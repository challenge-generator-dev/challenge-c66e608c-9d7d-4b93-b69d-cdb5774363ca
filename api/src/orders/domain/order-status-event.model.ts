import {
  OrderStatus,
  normalizeOrderStatus,
} from './order-status.catalog';

export interface OrderStatusEventInput {
  eventId: string;
  orderId: string;
  status: string;
  occurredAt: string | Date;
}

export interface SerializedOrderEventMessage {
  key: string;
  value: string;
  timestamp: string;
  headers: Readonly<Record<string, string>>;
}

const ISO_8601_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;

function normalizeIdentifier(value: string, fieldName: string): string {
  if (typeof value !== 'string') {
    throw new TypeError(`${fieldName} debe ser una cadena.`);
  }

  const normalized = value.trim();
  if (!normalized) {
    throw new RangeError(`${fieldName} no puede estar vacío.`);
  }
  if (normalized.length > 160) {
    throw new RangeError(`${fieldName} supera la longitud máxima de 160 caracteres.`);
  }

  return normalized;
}

function normalizeOccurredAt(value: string | Date): string {
  if (value instanceof Date) {
    if (!Number.isFinite(value.getTime())) {
      throw new RangeError('occurredAt contiene una fecha inválida.');
    }
    return value.toISOString();
  }

  if (typeof value !== 'string' || !ISO_8601_PATTERN.test(value.trim())) {
    throw new RangeError(
      'occurredAt debe tener formato ISO-8601 con zona horaria, por ejemplo 2026-01-15T10:30:00.000Z.',
    );
  }

  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) {
    throw new RangeError('occurredAt contiene una fecha inválida.');
  }

  return parsed.toISOString();
}

function readRequiredString(
  source: Record<string, unknown>,
  fieldName: string,
): string {
  const value = source[fieldName];
  if (typeof value !== 'string') {
    throw new TypeError(`El campo ${fieldName} debe ser una cadena.`);
  }
  return value;
}

export class OrderStatusEvent {
  readonly eventId: string;
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly occurredAt: string;

  constructor(input: OrderStatusEventInput);
  constructor(
    eventId: string,
    orderId: string,
    status: string,
    occurredAt: string | Date,
  );
  constructor(
    inputOrEventId: OrderStatusEventInput | string,
    orderId?: string,
    status?: string,
    occurredAt?: string | Date,
  ) {
    const input: OrderStatusEventInput =
      typeof inputOrEventId === 'string'
        ? {
            eventId: inputOrEventId,
            orderId: orderId ?? '',
            status: status ?? '',
            occurredAt: occurredAt ?? '',
          }
        : inputOrEventId;

    this.eventId = normalizeIdentifier(input.eventId, 'eventId');
    this.orderId = normalizeIdentifier(input.orderId, 'orderId');
    this.status = normalizeOrderStatus(input.status);
    this.occurredAt = normalizeOccurredAt(input.occurredAt);
    Object.freeze(this);
  }

  static from(input: OrderStatusEventInput): OrderStatusEvent {
    return new OrderStatusEvent(input);
  }

  static fromJSON(payload: string | Uint8Array): OrderStatusEvent {
    const serialized =
      typeof payload === 'string' ? payload : Buffer.from(payload).toString('utf8');

    let parsed: unknown;
    try {
      parsed = JSON.parse(serialized);
    } catch {
      throw new TypeError('El mensaje del evento no contiene JSON válido.');
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new TypeError('El evento serializado debe ser un objeto JSON.');
    }

    const source = parsed as Record<string, unknown>;
    return new OrderStatusEvent({
      eventId: readRequiredString(source, 'eventId'),
      orderId: readRequiredString(source, 'orderId'),
      status: readRequiredString(source, 'status'),
      occurredAt: readRequiredString(source, 'occurredAt'),
    });
  }

  static fromSerializedMessage(payload: string | Uint8Array): OrderStatusEvent {
    return OrderStatusEvent.fromJSON(payload);
  }

  get partitionKey(): string {
    return this.orderId;
  }

  hasSameIdentity(other: OrderStatusEvent): boolean {
    return this.eventId === other.eventId;
  }

  toKafkaMessage(): SerializedOrderEventMessage {
    return {
      key: this.orderId,
      value: JSON.stringify(this.toJSON()),
      timestamp: String(Date.parse(this.occurredAt)),
      headers: {
        eventType: 'order.status.changed',
        eventId: this.eventId,
      },
    };
  }

  toJSON(): {
    eventId: string;
    orderId: string;
    status: OrderStatus;
    occurredAt: string;
  } {
    return {
      eventId: this.eventId,
      orderId: this.orderId,
      status: this.status,
      occurredAt: this.occurredAt,
    };
  }
}