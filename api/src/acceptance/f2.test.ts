import { OrderEventProjectionService } from '../orders/application/order-event-projection.service';
import {
  KafkaConnectionSettings,
} from '../orders/domain/kafka-connection-settings.model';
import { KafkaMessageMetadata } from '../orders/domain/kafka-message-metadata.model';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { KafkaOrderEventConsumer } from '../orders/infrastructure/kafka/kafka-order-event-consumer.adapter';
import { OrderEventHandler } from '../orders/ports/order-event-handler.port';
import { KafkaConsumerClient } from '../orders/ports/kafka-consumer-client.port';

const STATUS_VALUES = ORDER_STATUS_VALUES as readonly string[];
const STATUS_A = STATUS_VALUES[0];
const STATUS_B = STATUS_VALUES[1] ?? STATUS_VALUES[0];

interface EventOverrides {
  eventId?: string;
  orderId?: string;
  status?: string;
  occurredAt?: string;
}

interface RecordedDelivery {
  event: OrderStatusEvent;
  metadata: KafkaMessageMetadata;
}

function buildEvent(overrides: EventOverrides = {}): OrderStatusEvent {
  return new OrderStatusEvent({
    eventId: overrides.eventId ?? 'evt-1',
    orderId: overrides.orderId ?? 'order-1',
    status: overrides.status ?? STATUS_A,
    occurredAt: overrides.occurredAt ?? '2026-01-15T10:30:00.000Z',
  });
}

function buildMetadata(offset = '1'): KafkaMessageMetadata {
  return new KafkaMessageMetadata({
    topic: 'orders.events',
    partition: 0,
    offset,
    key: 'order-1',
    timestamp: '2026-01-15T10:30:00.500Z',
  });
}

function createEventHandlerDouble() {
  const deliveries: RecordedDelivery[] = [];
  const handle = jest.fn(
    async (event: OrderStatusEvent, metadata: KafkaMessageMetadata) => {
      deliveries.push({ event, metadata });
    },
  );

  return {
    deliveries,
    handle,
    handler: { handle } as unknown as OrderEventHandler,
  };
}

function buildConsumer(
  handler: OrderEventHandler,
): KafkaOrderEventConsumer {
  const transport = {
    connect: jest.fn(async () => undefined),
    subscribe: jest.fn(async () => undefined),
    run: jest.fn(async () => undefined),
    disconnect: jest.fn(async () => undefined),
  };
  const client = {
    consumer: jest.fn(() => transport),
    createConsumer: jest.fn(() => transport),
    getConsumer: jest.fn(() => transport),
  };
  const settings = new KafkaConnectionSettings({
    brokers: ['localhost:9092'],
    clientId: 'acceptance-f2',
    groupId: 'acceptance-f2-group',
    topic: 'orders.events',
  });

  return new KafkaOrderEventConsumer(
    client as unknown as KafkaConsumerClient,
    settings,
    handler,
  );
}

function buildKafkaPayload(
  event: OrderStatusEvent | null,
  offset: string,
  rawValue?: string,
): Record<string, unknown> {
  const serialized = event?.toKafkaMessage();
  const value = rawValue ?? serialized?.value ?? '';
  const key = serialized?.key ?? 'order-1';
  const timestamp = serialized?.timestamp ?? '1767225600000';
  const headers = serialized?.headers ?? {};

  return {
    topic: 'orders.events',
    partition: 0,
    offset,
    key,
    value,
    timestamp,
    headers,
    eventId: event?.eventId,
    orderId: event?.orderId,
    status: event?.status,
    occurredAt: event?.occurredAt,
    message: {
      key: Buffer.from(key),
      value: Buffer.from(value),
      offset,
      timestamp,
      headers,
    },
  };
}

async function ignoreFailure(action: () => Promise<void>): Promise<void> {
  try {
    await action();
  } catch {
    return;
  }
}

describe('OrderEventProjectionService', () => {
  it('crea la proyección y notifica un evento nuevo', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    const unsubscribe = service.subscribe(listener);
    const event = buildEvent();

    await service.handle(event, buildMetadata());

    const snapshot = await service.snapshot();
    expect(snapshot).toHaveLength(1);
    expect(snapshot[0].orderId).toBe('order-1');
    expect(snapshot[0].status).toBe(STATUS_A);
    expect(snapshot[0].lastOccurredAt).toBe(event.occurredAt);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(event);

    unsubscribe();
  });

  it('mantiene el estado aislado por orden', async () => {
    const service = new OrderEventProjectionService();
    const firstEvent = buildEvent({
      eventId: 'evt-1',
      orderId: 'order-1',
      status: STATUS_A,
      occurredAt: '2026-01-15T10:30:00.000Z',
    });
    const secondEvent = buildEvent({
      eventId: 'evt-2',
      orderId: 'order-2',
      status: STATUS_B,
      occurredAt: '2026-01-15T10:31:00.000Z',
    });

    await service.handle(firstEvent, buildMetadata('1'));
    await service.handle(secondEvent, buildMetadata('2'));

    const snapshot = await service.snapshot();
    expect(snapshot).toHaveLength(2);

    const byOrder = new Map(
      snapshot.map((projection) => [projection.orderId, projection]),
    );
    expect(byOrder.get('order-1')?.lastEventId).toBe('evt-1');
    expect(byOrder.get('order-1')?.status).toBe(STATUS_A);
    expect(byOrder.get('order-2')?.lastEventId).toBe('evt-2');
    expect(byOrder.get('order-2')?.status).toBe(STATUS_B);
  });

  it('ignora un eventId duplicado', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    service.subscribe(listener);
    const event = buildEvent();

    await service.handle(event, buildMetadata('1'));
    const before = (await service.snapshot())[0];
    await service.handle(event, buildMetadata('2'));
    const after = (await service.snapshot())[0];

    expect(listener).toHaveBeenCalledTimes(1);
    expect(after).toBe(before);
    expect(after.lastEventId).toBe(event.eventId);
  });

  it('ignora un evento fuera de orden', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    service.subscribe(listener);
    const newest = buildEvent({
      eventId: 'evt-new',
      status: STATUS_B,
      occurredAt: '2026-01-15T11:00:00.000Z',
    });
    const late = buildEvent({
      eventId: 'evt-old',
      status: STATUS_A,
      occurredAt: '2026-01-15T09:00:00.000Z',
    });

    await service.handle(newest, buildMetadata('1'));
    await service.handle(late, buildMetadata('2'));

    const snapshot = await service.snapshot();
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(newest);
    expect(snapshot).toHaveLength(1);
    expect(snapshot[0].lastEventId).toBe('evt-new');
    expect(snapshot[0].status).toBe(STATUS_B);
    expect(snapshot[0].lastOccurredAt).toBe(newest.occurredAt);
  });
});

describe('KafkaOrderEventConsumer', () => {
  it('entrega un mensaje válido al manejador', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);
    const event = buildEvent({ eventId: 'evt-kafka-1' });

    await consumer.handleMessage(buildKafkaPayload(event, '7'));

    expect(handlerDouble.handle).toHaveBeenCalledTimes(1);
    expect(handlerDouble.deliveries).toHaveLength(1);

    const delivery = handlerDouble.deliveries[0];
    expect(delivery.event).toBeInstanceOf(OrderStatusEvent);
    expect(delivery.event.eventId).toBe(event.eventId);
    expect(delivery.event.orderId).toBe(event.orderId);
    expect(delivery.event.status).toBe(event.status);
    expect(delivery.metadata).toBeInstanceOf(KafkaMessageMetadata);
    expect(delivery.metadata.topic).toBe('orders.events');
    expect(delivery.metadata.partition).toBe(0);
    expect(delivery.metadata.offset).toBe('7');
  });

  it('descarta JSON malformado sin detener el consumo', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);

    await ignoreFailure(() =>
      consumer.handleMessage(buildKafkaPayload(null, '8', '{not-json')),
    );
    expect(handlerDouble.handle).not.toHaveBeenCalled();

    const validEvent = buildEvent({ eventId: 'evt-kafka-2' });
    await consumer.handleMessage(buildKafkaPayload(validEvent, '9'));

    expect(handlerDouble.handle).toHaveBeenCalledTimes(1);
    expect(handlerDouble.deliveries[0].event.eventId).toBe('evt-kafka-2');
  });

  it('descarta un sobre sin identificadores', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);
    const envelopeWithoutIds = JSON.stringify({
      orderId: 'order-1',
      status: STATUS_A,
      occurredAt: '2026-01-15T10:30:00.000Z',
    });

    await ignoreFailure(() =>
      consumer.handleMessage(
        buildKafkaPayload(null, '10', envelopeWithoutIds),
      ),
    );

    expect(handlerDouble.handle).not.toHaveBeenCalled();
    expect(handlerDouble.deliveries).toHaveLength(0);
  });
});