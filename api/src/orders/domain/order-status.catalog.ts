export const ORDER_STATUS_VALUES = [
  'CREATED',
  'PENDING',
  'PENDING_PAYMENT',
  'CONFIRMED',
  'PAID',
  'PROCESSING',
  'PREPARING',
  'IN_PROGRESS',
  'READY',
  'READY_FOR_PICKUP',
  'SHIPPED',
  'IN_TRANSIT',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'COMPLETED',
  'CANCELLED',
  'REFUNDED',
  'FAILED',
] as const;

export type OrderStatus = (typeof ORDER_STATUS_VALUES)[number];

const ORDER_STATUS_ALIASES: Readonly<Record<string, OrderStatus>> = {
  CANCELED: 'CANCELLED',
  COMPLETE: 'COMPLETED',
  DISPATCHED: 'SHIPPED',
  INPROGRESS: 'IN_PROGRESS',
  ON_HOLD: 'PENDING',
  PAYMENT_CONFIRMED: 'PAID',
  READY_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
};

const TERMINAL_STATUSES: readonly OrderStatus[] = [
  'DELIVERED',
  'COMPLETED',
  'CANCELLED',
  'REFUNDED',
  'FAILED',
];

const ALLOWED_TRANSITIONS: Readonly<
  Partial<Record<OrderStatus, readonly OrderStatus[]>>
> = {
  CREATED: ['PENDING', 'PENDING_PAYMENT', 'CONFIRMED', 'CANCELLED', 'FAILED'],
  PENDING: ['PENDING_PAYMENT', 'CONFIRMED', 'PAID', 'CANCELLED', 'FAILED'],
  PENDING_PAYMENT: ['PAID', 'CONFIRMED', 'CANCELLED', 'FAILED'],
  CONFIRMED: ['PAID', 'PREPARING', 'PROCESSING', 'CANCELLED'],
  PAID: ['PREPARING', 'PROCESSING', 'CANCELLED', 'REFUNDED'],
  PROCESSING: ['PREPARING', 'IN_PROGRESS', 'READY', 'SHIPPED', 'CANCELLED'],
  PREPARING: ['IN_PROGRESS', 'READY', 'READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  IN_PROGRESS: ['READY', 'READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  READY: ['READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  READY_FOR_PICKUP: ['SHIPPED', 'IN_TRANSIT', 'CANCELLED'],
  SHIPPED: ['IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'],
  IN_TRANSIT: ['OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED'],
  OUT_FOR_DELIVERY: ['DELIVERED', 'FAILED'],
  DELIVERED: ['COMPLETED', 'REFUNDED'],
  COMPLETED: ['REFUNDED'],
  CANCELLED: ['REFUNDED'],
  FAILED: ['PENDING', 'CANCELLED'],
};

function normalizeStatusKey(value: string): string {
  return value
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '_')
    .replace(/_+/g, '_');
}

export function normalizeOrderStatus(value: string): OrderStatus {
  if (typeof value !== 'string') {
    throw new TypeError('El estado de la orden debe ser una cadena.');
  }

  const key = normalizeStatusKey(value);
  if (!key) {
    throw new RangeError('El estado de la orden no puede estar vacío.');
  }

  const directMatch = ORDER_STATUS_VALUES.find((status) => status === key);
  if (directMatch) {
    return directMatch;
  }

  const aliasMatch = ORDER_STATUS_ALIASES[key];
  if (aliasMatch) {
    return aliasMatch;
  }

  throw new RangeError(
    `Estado de orden no soportado: "${value}". Estados válidos: ${ORDER_STATUS_VALUES.join(', ')}.`,
  );
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    normalizeOrderStatus(value);
    return true;
  } catch {
    return false;
  }
}

export function isTerminalOrderStatus(value: string): boolean {
  const normalized = normalizeOrderStatus(value);
  return TERMINAL_STATUSES.includes(normalized);
}

export function canTransitionOrderStatus(
  currentStatus: string,
  nextStatus: string,
): boolean {
  const current = normalizeOrderStatus(currentStatus);
  const next = normalizeOrderStatus(nextStatus);

  if (current === next) {
    return true;
  }

  return (ALLOWED_TRANSITIONS[current] ?? []).includes(next);
}