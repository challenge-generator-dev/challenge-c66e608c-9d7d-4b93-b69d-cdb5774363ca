import type { OrderStatus } from './order-status-event.model';

export interface OrderProjection {
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly lastEventId: string;
  readonly lastOccurredAt: string;
  readonly updatedAt: string;
}

export type OrderProjectionField = keyof OrderProjection;

export const ORDER_PROJECTION_FIELDS = [
  'orderId',
  'status',
  'lastEventId',
  'lastOccurredAt',
  'updatedAt',
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonBlankText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isText(value: unknown): value is string {
  return typeof value === 'string';
}

export function isOrderProjection(value: unknown): value is OrderProjection {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonBlankText(value['orderId']) &&
    isNonBlankText(value['status']) &&
    isText(value['lastEventId']) &&
    isText(value['lastOccurredAt']) &&
    isText(value['updatedAt'])
  );
}

export function projectionActivityTimestamp(
  projection: OrderProjection,
): number {
  const occurredAt = Date.parse(projection.lastOccurredAt);
  const updatedAt = Date.parse(projection.updatedAt);
  const validOccurredAt = Number.isFinite(occurredAt) ? occurredAt : 0;
  const validUpdatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;

  return Math.max(validOccurredAt, validUpdatedAt);
}

export function selectLatestOrderProjection(
  current: OrderProjection,
  candidate: OrderProjection,
): OrderProjection {
  if (current.orderId !== candidate.orderId) {
    return candidate;
  }

  if (current.lastEventId === candidate.lastEventId) {
    return current;
  }

  return projectionActivityTimestamp(candidate) >=
    projectionActivityTimestamp(current)
    ? candidate
    : current;
}

export function mergeOrderProjectionLists(
  current: readonly OrderProjection[],
  incoming: readonly OrderProjection[],
): OrderProjection[] {
  const projectionsByOrderId = new Map<string, OrderProjection>();

  for (const projection of [...current, ...incoming]) {
    const existing = projectionsByOrderId.get(projection.orderId);
    projectionsByOrderId.set(
      projection.orderId,
      existing
        ? selectLatestOrderProjection(existing, projection)
        : projection,
    );
  }

  return Array.from(projectionsByOrderId.values());
}

export function sortOrderProjectionsByRecentActivity(
  projections: readonly OrderProjection[],
): OrderProjection[] {
  return [...projections].sort((left, right) => {
    const activityDifference =
      projectionActivityTimestamp(right) - projectionActivityTimestamp(left);

    return activityDifference !== 0
      ? activityDifference
      : left.orderId.localeCompare(right.orderId);
  });
}