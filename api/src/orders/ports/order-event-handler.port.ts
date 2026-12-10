import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';

/**
 * Puerto de entrada para entregar al núcleo los eventos que ya fueron
 * deserializados por un adaptador de mensajería.
 *
 * Los metadatos viajan por separado para que las decisiones de proyección
 * puedan usar la posición real del mensaje sin acoplar el dominio a Kafka.
 */
export abstract class OrderEventHandler {
  abstract handle(
    event: OrderStatusEvent,
    metadata: KafkaMessageMetadata,
  ): Promise<void>;
}

/**
 * Tokens de inyección. Se exponen como alias de la misma clase abstracta
 * para que el puerto pueda utilizarse tanto como tipo como token de NestJS.
 */
export const ORDER_EVENT_HANDLER = OrderEventHandler;
export const ORDER_EVENT_HANDLER_PORT = OrderEventHandler;
export const ORDER_EVENT_HANDLER_TOKEN = OrderEventHandler;