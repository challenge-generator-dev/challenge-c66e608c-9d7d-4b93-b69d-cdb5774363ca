import {
  mergeOrderProjectionLists,
  selectLatestOrderProjection,
  sortOrderProjectionsByRecentActivity,
  type OrderProjection,
} from './order-projection.model';

export type OrderConnectionStatus =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'live'
  | 'reconnecting'
  | 'disconnected'
  | 'offline'
  | 'error';

export type OrderBoardSeverity = 'info' | 'warning' | 'error';

export type OrderBoardDiagnosticCode = string;

export interface OrderBoardDiagnostic {
  readonly code: OrderBoardDiagnosticCode;
  readonly message: string;
  readonly severity: OrderBoardSeverity;
  readonly occurredAt: string;
  readonly recoverable: boolean;
  readonly eventId?: string;
  readonly orderId?: string;
}

export interface OrderBoardState {
  readonly orders: readonly OrderProjection[];
  readonly connectionStatus: OrderConnectionStatus;
  readonly lastDiagnostic: OrderBoardDiagnostic | null;
  readonly lastEventId: string | null;
  readonly lastSnapshotAt: string | null;
  readonly lastEventAt: string | null;
  readonly pendingEventCount: number;
}

export const ORDER_CONNECTION_STATUSES = [
  'idle',
  'connecting',
  'connected',
  'live',
  'reconnecting',
  'disconnected',
  'offline',
  'error',
] as const;

export const INITIAL_ORDER_BOARD_STATE: OrderBoardState = Object.freeze({
  orders: Object.freeze([]),
  connectionStatus: 'idle',
  lastDiagnostic: null,
  lastEventId: null,
  lastSnapshotAt: null,
  lastEventAt: null,
  pendingEventCount: 0,
});

export function createInitialOrderBoardState(
  overrides: Partial<OrderBoardState> = {},
): OrderBoardState {
  return {
    ...INITIAL_ORDER_BOARD_STATE,
    ...overrides,
    orders: overrides.orders ?? [],
  };
}

export function upsertOrderProjection(
  state: OrderBoardState,
  projection: OrderProjection,
): OrderBoardState {
  const currentIndex = state.orders.findIndex(
    (current) => current.orderId === projection.orderId,
  );

  if (currentIndex < 0) {
    return {
      ...state,
      orders: [...state.orders, projection],
      lastEventId: projection.lastEventId,
      lastEventAt: projection.lastOccurredAt,
    };
  }

  const currentProjection = state.orders[currentIndex];
  const selectedProjection = selectLatestOrderProjection(
    currentProjection,
    projection,
  );

  if (selectedProjection === currentProjection) {
    return state;
  }

  const orders = [...state.orders];
  orders[currentIndex] = selectedProjection;

  return {
    ...state,
    orders,
    lastEventId: selectedProjection.lastEventId,
    lastEventAt: selectedProjection.lastOccurredAt,
  };
}

export function applyOrderSnapshot(
  state: OrderBoardState,
  snapshot: readonly OrderProjection[],
  receivedAt: string,
): OrderBoardState {
  const mergedOrders = mergeOrderProjectionLists(state.orders, snapshot);
  const mostRecentOrder = sortOrderProjectionsByRecentActivity(mergedOrders)[0];

  return {
    ...state,
    orders: mergedOrders,
    lastSnapshotAt: receivedAt,
    lastEventId: state.lastEventId ?? mostRecentOrder?.lastEventId ?? null,
    lastEventAt: state.lastEventAt ?? mostRecentOrder?.lastOccurredAt ?? null,
    pendingEventCount: 0,
  };
}

export function withOrderBoardConnection(
  state: OrderBoardState,
  connectionStatus: OrderConnectionStatus,
  diagnostic: OrderBoardDiagnostic | null = state.lastDiagnostic,
): OrderBoardState {
  if (
    state.connectionStatus === connectionStatus &&
    state.lastDiagnostic === diagnostic
  ) {
    return state;
  }

  return {
    ...state,
    connectionStatus,
    lastDiagnostic: diagnostic,
  };
}

export function withOrderBoardDiagnostic(
  state: OrderBoardState,
  diagnostic: OrderBoardDiagnostic,
): OrderBoardState {
  return {
    ...state,
    lastDiagnostic: diagnostic,
  };
}

export function withPendingEventCount(
  state: OrderBoardState,
  pendingEventCount: number,
): OrderBoardState {
  return {
    ...state,
    pendingEventCount: Math.max(0, pendingEventCount),
  };
}

export function findOrderProjection(
  state: OrderBoardState,
  orderId: string,
): OrderProjection | undefined {
  return state.orders.find((projection) => projection.orderId === orderId);
}

export function hasLiveOrderConnection(state: OrderBoardState): boolean {
  return (
    state.connectionStatus === 'connected' ||
    state.connectionStatus === 'live'
  );
}