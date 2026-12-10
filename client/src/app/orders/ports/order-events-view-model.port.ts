import { InjectionToken, type Signal } from '@angular/core';
import type { Observable } from 'rxjs';
import {
  hasLiveOrderConnection,
  type OrderBoardDiagnostic,
  type OrderBoardSeverity,
  type OrderBoardState,
  type OrderConnectionStatus,
} from '../domain/order-board-state.model';
import type { OrderProjection } from '../domain/order-projection.model';

export type OrderBoardNotificationKind = string;

export const ORDER_BOARD_NOTIFICATION_KINDS = [
  'snapshot',
  'order-event',
  'connection',
  'validation',
  'diagnostic',
] as const;

export interface OrderBoardNotification {
  readonly id: string;
  readonly kind: OrderBoardNotificationKind;
  readonly severity: OrderBoardSeverity;
  readonly message: string;
  readonly occurredAt: string;
  readonly orderId?: string;
  readonly eventId?: string;
}

export interface CreateOrderBoardNotificationInput {
  readonly id?: string;
  readonly kind: OrderBoardNotificationKind;
  readonly severity?: OrderBoardSeverity;
  readonly message: string;
  readonly occurredAt: string;
  readonly orderId?: string;
  readonly eventId?: string;
}

export interface OrderEventsViewModel {
  readonly state: Signal<OrderBoardState>;
  readonly notifications$: Observable<OrderBoardNotification>;
  start(): void;
  stop(): void;
}

export interface OrderEventsViewModelPort extends OrderEventsViewModel {}

export const ORDER_EVENTS_VIEW_MODEL =
  new InjectionToken<OrderEventsViewModel>('OrderEventsViewModel');

export const ORDER_EVENTS_VIEW_MODEL_PORT = ORDER_EVENTS_VIEW_MODEL;

export const OrderEventsViewModel = ORDER_EVENTS_VIEW_MODEL;
export const OrderEventsViewModelPort = ORDER_EVENTS_VIEW_MODEL;

export function createOrderBoardNotification(
  input: CreateOrderBoardNotificationInput,
): OrderBoardNotification {
  const subjectId = input.eventId ?? input.orderId ?? 'board';
  const notification: OrderBoardNotification = {
    id: input.id ?? `${input.kind}:${subjectId}:${input.occurredAt}`,
    kind: input.kind,
    severity: input.severity ?? 'info',
    message: input.message,
    occurredAt: input.occurredAt,
  };

  return {
    ...notification,
    ...(input.orderId === undefined ? {} : { orderId: input.orderId }),
    ...(input.eventId === undefined ? {} : { eventId: input.eventId }),
  };
}

export function selectOrderBoardOrders(
  state: OrderBoardState,
): readonly OrderProjection[] {
  return state.orders;
}

export function selectOrderBoardConnection(
  state: OrderBoardState,
): OrderConnectionStatus {
  return state.connectionStatus;
}

export function selectOrderBoardDiagnostic(
  state: OrderBoardState,
): OrderBoardDiagnostic | null {
  return state.lastDiagnostic;
}

export function isOrderBoardConnected(state: OrderBoardState): boolean {
  return hasLiveOrderConnection(state);
}