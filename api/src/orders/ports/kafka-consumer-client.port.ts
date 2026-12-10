import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';

export interface KafkaConsumerMessageContent {
  readonly offset: string | number;
  readonly key?: string | Uint8Array | null;
  readonly value?: string | Uint8Array | null;
  readonly timestamp?: string | number | Date | null;
  readonly headers?: Readonly<Record<string, unknown>>;
  readonly [attribute: string]: unknown;
}

/**
 * Forma neutral del mensaje entregado por el cliente consumidor.
 *
 * Conserva el sobre de Kafka para que el adaptador pueda deserializar el
 * valor y construir los metadatos sin depender de los tipos del SDK.
 */
export interface KafkaConsumerMessage {
  readonly topic: string;
  readonly partition: number;
  readonly message: KafkaConsumerMessageContent;
  readonly metadata?: KafkaMessageMetadata;
  readonly [attribute: string]: unknown;
}

export type KafkaConsumerPayload = KafkaConsumerMessage;

export type KafkaConsumerMessageHandler = (
  payload: KafkaConsumerMessage,
) => Promise<void>;

/**
 * Abstracción del consumidor Kafka utilizada por el adaptador de entrada.
 * La implementación concreta administra la conexión del SDK y entrega cada
 * mensaje junto con su sobre original y sus metadatos.
 */
export abstract class KafkaConsumerClient {
  abstract connect(): Promise<void>;

  abstract subscribe(topic: string): Promise<void>;

  abstract run(handler: KafkaConsumerMessageHandler): Promise<void>;

  abstract disconnect(): Promise<void>;
}

/**
 * Tokens de inyección para enlazar el cliente concreto sin acoplar el
 * adaptador de consumo a KafkaJS.
 */
export const KAFKA_CONSUMER_CLIENT = KafkaConsumerClient;
export const KAFKA_CONSUMER_CLIENT_PORT = KafkaConsumerClient;
export const KAFKA_CONSUMER_CLIENT_TOKEN = KafkaConsumerClient;