import 'reflect-metadata';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { KafkaConnectionSettings } from '../orders/domain/kafka-connection-settings.model';
import { KafkaPublishError } from '../orders/domain/kafka-publish-error.model';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../orders/domain/publish-order-status.command';
import {
  OrderEventPublisher,
  OrderEventValidationError,
} from '../orders/application/order-event-publisher.service';
import { KafkaEventProducer } from '../orders/infrastructure/kafka/kafka-event-producer.adapter';
import { KafkaProducerClient } from '../orders/ports/kafka-producer-client.port';
import { OrderStatusEventSink } from '../orders/ports/order-status-event-sink.port';

const OCCURRED_AT = '2026-01-15T10:30:00.000Z';
const VALID_STATUS: string = ORDER_STATUS_VALUES[0];

describe('OrderEventPublisher', () => {
  function buildPublisher() {
    const publish = jest
      .fn<Promise<void>, [OrderStatusEvent]>()
      .mockResolvedValue(undefined);
    const sink = { publish } as unknown as OrderStatusEventSink;
    return { publisher: new OrderEventPublisher(sink), publish };
  }

  it('publica un evento de estado válido', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-1',
      orderId: 'order-1',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });

    await publisher.publish(command);

    expect(publish).toHaveBeenCalledTimes(1);
    const event = publish.mock.calls[0][0];
    expect(event).toBeInstanceOf(OrderStatusEvent);
    expect(event.eventId).toBe('evt-1');
    expect(event.orderId).toBe('order-1');
    expect(event.status).toBe(VALID_STATUS);
    expect(event.occurredAt).toBe(new Date(OCCURRED_AT).toISOString());
  });

  it('rechaza un evento sin orderId', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-2',
      orderId: '   ',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });

    const error = await publisher
      .publish(command)
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(OrderEventValidationError);
    expect((error as Error).message).toMatch(/orderId/);
    expect(publish).not.toHaveBeenCalled();
  });

  it('rechaza un estado no admitido', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-3',
      orderId: 'order-3',
      status: 'ESTADO_FUERA_DEL_CATALOGO',
      occurredAt: OCCURRED_AT,
    });

    const error = await publisher
      .publish(command)
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(OrderEventValidationError);
    expect((error as Error).message).toMatch(/estado/i);
    expect(publish).not.toHaveBeenCalled();
  });
});

describe('KafkaEventProducer', () => {
  interface ProducerRecord {
    topic: string;
    messages: Array<{
      key: string;
      value: string;
      timestamp?: string;
      headers?: Record<string, string>;
    }>;
  }

  interface ProducerClientDouble {
    connect: jest.Mock<Promise<void>, []>;
    send: jest.Mock<Promise<void>, [ProducerRecord]>;
    disconnect: jest.Mock<Promise<void>, []>;
  }

  function buildSettings(): KafkaConnectionSettings {
    return new KafkaConnectionSettings({
      brokers: ['localhost:9092'],
      clientId: 'orders-api-test',
      groupId: 'orders-api-test-group',
      topic: 'orders.events',
    });
  }

  function buildEvent(): OrderStatusEvent {
    return new OrderStatusEvent({
      eventId: 'evt-100',
      orderId: 'order-100',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });
  }

  function buildProducer(client: ProducerClientDouble): KafkaEventProducer {
    return new KafkaEventProducer(
      client as unknown as KafkaProducerClient,
      buildSettings(),
    );
  }

  it('envía el evento con clave de orden al topic configurado', async () => {
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
      send: jest
        .fn<Promise<void>, [ProducerRecord]>()
        .mockResolvedValue(undefined),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    await producer.publish(buildEvent());

    expect(client.connect).toHaveBeenCalledTimes(1);
    expect(client.send).toHaveBeenCalledTimes(1);

    const record = client.send.mock.calls[0][0];
    expect(record.topic).toBe('orders.events');
    expect(record.messages).toHaveLength(1);
    expect(record.messages[0].key).toBe('order-100');
    expect(JSON.parse(record.messages[0].value)).toEqual({
      eventId: 'evt-100',
      orderId: 'order-100',
      status: VALID_STATUS,
      occurredAt: new Date(OCCURRED_AT).toISOString(),
    });
  });

  it('traduce un fallo de conexión', async () => {
    const failure = new Error('No hay broker disponible');
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockRejectedValue(failure),
      send: jest.fn<Promise<void>, [ProducerRecord]>(),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    const error = await producer
      .publish(buildEvent())
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(KafkaPublishError);
    expect((error as { cause?: unknown }).cause).toBe(failure);
    expect(client.send).not.toHaveBeenCalled();
  });

  it('traduce un fallo de envío', async () => {
    const failure = new Error('El broker rechazó el mensaje');
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
      send: jest
        .fn<Promise<void>, [ProducerRecord]>()
        .mockRejectedValue(failure),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    const error = await producer
      .publish(buildEvent())
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(KafkaPublishError);
    expect((error as { cause?: unknown }).cause).toBe(failure);
  });
});