import { InjectionToken } from '@angular/core';
import type { Observable, Subscription } from 'rxjs';
import type { OrderProjection } from '../domain/order-projection.model';
import type { OrderStatusEvent } from '../domain/order-status-event.model';

export const ORDER_SNAPSHOT_PATH = '/orders';
export const ORDER_EVENT_STREAM_PATH = '/orders/events';

export interface OrderEventsGateway {
  getOrderSnapshot(): Observable<OrderProjection[]>;
  streamOrderEvents(): Observable<OrderStatusEvent>;
  closeEventStream?(): void;
}

export interface OrderEventsGatewayPort extends OrderEventsGateway {}

export const ORDER_EVENTS_GATEWAY =
  new InjectionToken<OrderEventsGateway>('OrderEventsGateway');

export const ORDER_EVENTS_GATEWAY_PORT = ORDER_EVENTS_GATEWAY;

export const OrderEventsGateway = ORDER_EVENTS_GATEWAY;
export const OrderEventsGatewayPort = ORDER_EVENTS_GATEWAY;

export interface OrderEventsGatewayPaths {
  readonly snapshot: typeof ORDER_SNAPSHOT_PATH;
  readonly eventStream: typeof ORDER_EVENT_STREAM_PATH;
}

export const ORDER_EVENTS_GATEWAY_PATHS: OrderEventsGatewayPaths = {
  snapshot: ORDER_SNAPSHOT_PATH,
  eventStream: ORDER_EVENT_STREAM_PATH,
};

export function isOrderEventsGateway(
  value: unknown,
): value is OrderEventsGateway {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate['getOrderSnapshot'] === 'function' &&
    typeof candidate['streamOrderEvents'] === 'function'
  );
}

export function closeOrderEventStream(
  subscription: Subscription | null | undefined,
): void {
  if (subscription && !subscription.closed) {
    subscription.unsubscribe();
  }
}