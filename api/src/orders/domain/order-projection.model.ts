import {
  OrderStatus,
  isTerminalOrderStatus,
  normalizeOrderStatus,
} from './order-status.catalog';
import { OrderStatusEvent } from './order-status-event.model';

export interface OrderProjectionState {
  orderId: string;
  status: string;
  lastEventId: string;
  lastOccurredAt: string;
  updatedAt: string;
}

function normalizeRequiredText(value: string, fieldName: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new RangeError(`${fieldName} debe ser una cadena no vacía.`);
  }
  return value.trim();
}

function normalizeProjectionDate(
  value: string | Date,
  fieldName: string,
): string {
  const parsed = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(parsed.getTime())) {
    throw new RangeError(`${fieldName} debe contener una fecha válida.`);
  }
  return parsed.toISOString();
}

export class OrderProjection {
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly lastEventId: string;
  readonly lastOccurredAt: string;
  readonly updatedAt: string;

  constructor(state: OrderProjectionState);
  constructor(
    orderId: string,
    status: string,
    lastEventId: string,
    lastOccurredAt: string,
    updatedAt?: string,
  );
  constructor(
    stateOrOrderId: OrderProjectionState | string,
    status?: string,
    lastEventId?: string,
    lastOccurredAt?: string,
    updatedAt?: string,
  ) {
    const state: OrderProjectionState =
      typeof stateOrOrderId === 'string'
        ? {
            orderId: stateOrOrderId,
            status: status ?? '',
            lastEventId: lastEventId ?? '',
            lastOccurredAt: lastOccurredAt ?? '',
            updatedAt: updatedAt ?? lastOccurredAt ?? '',
          }
        : stateOrOrderId;

    this.orderId = normalizeRequiredText(state.orderId, 'orderId');
    this.status = normalizeOrderStatus(state.status);
    this.lastEventId = normalizeRequiredText(state.lastEventId, 'lastEventId');
    this.lastOccurredAt = normalizeProjectionDate(
      state.lastOccurredAt,
      'lastOccurredAt',
    );
    this.updatedAt = normalizeProjectionDate(state.updatedAt, 'updatedAt');
    Object.freeze(this);
  }

  static fromEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    return new OrderProjection({
      orderId: event.orderId,
      status: event.status,
      lastEventId: event.eventId,
      lastOccurredAt: event.occurredAt,
      updatedAt: normalizeProjectionDate(observedAt, 'observedAt'),
    });
  }

  static restore(state: OrderProjectionState): OrderProjection {
    return new OrderProjection(state);
  }

  get terminal(): boolean {
    return isTerminalOrderStatus(this.status);
  }

  shouldApply(event: OrderStatusEvent): boolean {
    if (event.orderId !== this.orderId) {
      throw new RangeError(
        `El evento pertenece a la orden ${event.orderId} y no puede aplicarse a ${this.orderId}.`,
      );
    }

    if (event.eventId === this.lastEventId) {
      return false;
    }

    const incomingTime = Date.parse(event.occurredAt);
    const currentTime = Date.parse(this.lastOccurredAt);

    if (incomingTime > currentTime) {
      return true;
    }
    if (incomingTime < currentTime) {
      return false;
    }

    return event.eventId.localeCompare(this.lastEventId) > 0;
  }

  applyEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    if (!this.shouldApply(event)) {
      return this;
    }

    return OrderProjection.fromEvent(event, observedAt);
  }

  withEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    return this.applyEvent(event, observedAt);
  }

  toSnapshot(): OrderProjectionState {
    return {
      orderId: this.orderId,
      status: this.status,
      lastEventId: this.lastEventId,
      lastOccurredAt: this.lastOccurredAt,
      updatedAt: this.updatedAt,
    };
  }

  toJSON(): OrderProjectionState {
    return this.toSnapshot();
  }
}