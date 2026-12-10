import { OrderProjection } from '../domain/order-projection.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';

export type OrderProjectionListener = (event: OrderStatusEvent) => void;

export type UnsubscribeFromOrderEvents = () => void;

/**
 * Puerto de consulta para las proyecciones de órdenes.
 *
 * La instantánea permite reconstruir el estado inicial de un cliente y la
 * suscripción entrega únicamente los eventos que ya fueron aplicados a la
 * proyección, evitando publicar cambios antes de actualizar el estado.
 */
export abstract class OrderEventsQuery {
  abstract snapshot(): Promise<OrderProjection[]>;

  abstract subscribe(
    listener: OrderProjectionListener,
  ): UnsubscribeFromOrderEvents;
}

/**
 * Tokens de inyección compatibles con el uso directo de la clase abstracta.
 */
export const ORDER_EVENTS_QUERY = OrderEventsQuery;
export const ORDER_EVENTS_QUERY_PORT = OrderEventsQuery;
export const ORDER_EVENTS_QUERY_TOKEN = OrderEventsQuery;