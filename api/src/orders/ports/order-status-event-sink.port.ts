import { OrderStatusEvent } from '../domain/order-status-event.model';

export const ORDER_STATUS_EVENT_SINK = Symbol('OrderStatusEventSink');

/**
 * Contrato que el caso de uso necesita para entregar un evento ya validado.
 * La implementación concreta puede ser Kafka, una cola o un doble en memoria.
 */
export interface OrderStatusEventSinkContract {
  publish(event: OrderStatusEvent): Promise<void>;
}

export abstract class OrderStatusEventSink
  implements OrderStatusEventSinkContract
{
  abstract publish(event: OrderStatusEvent): Promise<void>;
}