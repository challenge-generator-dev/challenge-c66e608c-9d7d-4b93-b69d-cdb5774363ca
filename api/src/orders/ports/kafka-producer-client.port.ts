import { KafkaConnectionSettings } from '../domain/kafka-connection-settings.model';
import { SerializedOrderEventMessage } from '../domain/order-status-event.model';

export const KAFKA_PRODUCER_CLIENT = Symbol('KafkaProducerClient');

export interface KafkaProducerRecord {
  topic: string;
  messages: SerializedOrderEventMessage[];
  acks?: number;
  timeout?: number;
}

/**
 * Puerto del cliente productor: permite reemplazar KafkaJS por dobles de prueba
 * sin modificar el adaptador que serializa y publica los eventos.
 */
export abstract class KafkaProducerClient {
  abstract connect(): Promise<void>;

  abstract send(record: KafkaProducerRecord): Promise<unknown>;

  abstract disconnect(): Promise<void>;
}

export interface KafkaProducerClientFactory {
  create(settings: KafkaConnectionSettings): KafkaProducerClient;
}