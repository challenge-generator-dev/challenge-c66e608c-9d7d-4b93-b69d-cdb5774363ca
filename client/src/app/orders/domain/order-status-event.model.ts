export type OrderStatus = string;

export interface OrderStatusEvent {
  readonly eventId: string;
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly occurredAt: string;
}

export const ORDER_STATUS_EVENT_FIELDS = [
  'eventId',
  'orderId',
  'status',
  'occurredAt',
] as const;

export type OrderStatusEventField = (typeof ORDER_STATUS_EVENT_FIELDS)[number];

export interface OrderEventValidationIssue {
  readonly field: OrderStatusEventField | 'event';
  readonly message: string;
}

export interface OrderEventValidationResult {
  readonly valid: boolean;
  readonly event: OrderStatusEvent | null;
  readonly issues: readonly OrderEventValidationIssue[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonBlankText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isReadableTimestamp(value: string): boolean {
  return Number.isFinite(Date.parse(value));
}

export function validateOrderStatusEvent(
  candidate: unknown,
): OrderEventValidationResult {
  if (!isRecord(candidate)) {
    return {
      valid: false,
      event: null,
      issues: [
        {
          field: 'event',
          message: 'El mensaje recibido no contiene un objeto de evento.',
        },
      ],
    };
  }

  const eventId = candidate['eventId'];
  const orderId = candidate['orderId'];
  const status = candidate['status'];
  const occurredAt = candidate['occurredAt'];
  const issues: OrderEventValidationIssue[] = [];

  if (!isNonBlankText(eventId)) {
    issues.push({
      field: 'eventId',
      message: 'eventId debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(orderId)) {
    issues.push({
      field: 'orderId',
      message: 'orderId debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(status)) {
    issues.push({
      field: 'status',
      message: 'status debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(occurredAt)) {
    issues.push({
      field: 'occurredAt',
      message: 'occurredAt debe ser un texto no vacío.',
    });
  } else if (!isReadableTimestamp(occurredAt)) {
    issues.push({
      field: 'occurredAt',
      message: 'occurredAt debe representar una fecha interpretable.',
    });
  }

  if (issues.length > 0) {
    return { valid: false, event: null, issues };
  }

  return {
    valid: true,
    event: {
      eventId: eventId as string,
      orderId: orderId as string,
      status: status as OrderStatus,
      occurredAt: occurredAt as string,
    },
    issues: [],
  };
}

export function isOrderStatusEvent(value: unknown): value is OrderStatusEvent {
  return validateOrderStatusEvent(value).valid;
}

export function parseOrderStatusEvent(
  value: unknown,
): OrderStatusEvent | null {
  return validateOrderStatusEvent(value).event;
}

export function isSameOrderStatusEvent(
  left: OrderStatusEvent,
  right: OrderStatusEvent,
): boolean {
  return (
    left.eventId === right.eventId &&
    left.orderId === right.orderId &&
    left.status === right.status &&
    left.occurredAt === right.occurredAt
  );
}