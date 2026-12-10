import { HttpException, HttpStatus } from '@nestjs/common';
import { OrderProjection } from '../orders/domain/order-projection.model';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { OrderEventsController } from '../orders/presentation/http/order-events.controller';
import { SseStream } from '../orders/presentation/sse/sse-stream.model';
import { OrderEventsQuery } from '../orders/ports/order-events-query.port';

const STATUS_VALUES = ORDER_STATUS_VALUES as readonly string[];
const STATUS_A = STATUS_VALUES[0];
const STATUS_B = STATUS_VALUES[1] ?? STATUS_VALUES[0];

function buildEvent(
  eventId: string,
  orderId: string,
  status: string,
  occurredAt: string,
): OrderStatusEvent {
  return new OrderStatusEvent({ eventId, orderId, status, occurredAt });
}

function buildProjection(event: OrderStatusEvent): OrderProjection {
  return OrderProjection.fromEvent(
    event,
    new Date('2026-01-15T10:35:00.000Z'),
  );
}

function createQueryDouble() {
  let emit: ((event: OrderStatusEvent) => void) | undefined;
  const unsubscribe = jest.fn();
  const query = {
    snapshot: jest.fn(),
    subscribe: jest.fn((listener: (event: OrderStatusEvent) => void) => {
      emit = listener;
      return unsubscribe;
    }),
  };

  return {
    query,
    unsubscribe,
    emit: (event: OrderStatusEvent) => {
      if (!emit) {
        throw new Error('No hay ninguna suscripción SSE activa.');
      }
      emit(event);
    },
  };
}

function createStreamDouble() {
  const headers: Record<string, string> = {};
  const writes: string[] = [];
  const closeListeners: Array<() => void> = [];
  const stream = {
    headers,
    writes,
    setHeader: jest.fn((name: string, value: string) => {
      headers[name] = value;
    }),
    write: jest.fn((chunk: string) => {
      writes.push(chunk);
    }),
    end: jest.fn(),
    close: jest.fn(() => {
      for (const listener of [...closeListeners]) {
        listener();
      }
    }),
    onClose: jest.fn((listener: () => void) => {
      closeListeners.push(listener);
    }),
  };

  return { stream, headers, writes, closeListeners };
}

describe('OrderEventsController', () => {
  it('devuelve la instantánea de órdenes', async () => {
    const queryDouble = createQueryDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    const projections = [
      buildProjection(
        buildEvent(
          'evt-1',
          'order-1',
          STATUS_A,
          '2026-01-15T10:30:00.000Z',
        ),
      ),
      buildProjection(
        buildEvent(
          'evt-2',
          'order-2',
          STATUS_B,
          '2026-01-15T10:31:00.000Z',
        ),
      ),
    ];
    queryDouble.query.snapshot.mockResolvedValue(projections);

    const result = await controller.getSnapshot();

    expect(queryDouble.query.snapshot).toHaveBeenCalledTimes(1);
    expect(result).toEqual(projections);
    expect(result.map((projection) => projection.orderId)).toEqual([
      'order-1',
      'order-2',
    ]);
  });

  it('transmite eventos por SSE y limpia al desconectar', () => {
    const queryDouble = createQueryDouble();
    const streamDouble = createStreamDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    const event = buildEvent(
      'evt-sse-1',
      'order-1',
      STATUS_A,
      '2026-01-15T10:30:00.000Z',
    );

    const cleanup = controller.streamEvents(
      streamDouble.stream as unknown as SseStream,
    );

    expect(streamDouble.headers['Content-Type']).toBe('text/event-stream');
    expect(streamDouble.headers['Cache-Control']).toBe('no-cache');
    expect(queryDouble.query.subscribe).toHaveBeenCalledTimes(1);

    queryDouble.emit(event);

    const serialized = JSON.stringify(event.toJSON());
    expect(
      streamDouble.writes.some(
        (chunk) => chunk.startsWith('data: ') && chunk.includes(serialized),
      ),
    ).toBe(true);

    for (const listener of [...streamDouble.closeListeners]) {
      listener();
    }

    expect(queryDouble.unsubscribe).toHaveBeenCalledTimes(1);

    cleanup();
    expect(queryDouble.unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('oculta un fallo de consulta', async () => {
    const queryDouble = createQueryDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    queryDouble.query.snapshot.mockRejectedValue(
      new Error('detalle interno del puerto 5432'),
    );

    let captured: unknown;
    try {
      await controller.getSnapshot();
    } catch (error) {
      captured = error;
    }

    expect(captured).toBeInstanceOf(HttpException);
    const httpError = captured as HttpException;
    expect(httpError.getStatus()).toBe(HttpStatus.INTERNAL_SERVER_ERROR);

    const body = JSON.stringify(httpError.getResponse());
    expect(body).toContain('No fue posible consultar');
    expect(body).not.toContain('5432');
    expect(body).not.toContain('detalle interno');
    expect(body.toLowerCase()).not.toContain('stack');
  });
});