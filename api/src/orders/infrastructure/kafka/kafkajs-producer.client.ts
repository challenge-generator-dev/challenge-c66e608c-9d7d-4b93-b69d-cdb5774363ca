// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, OnModuleDestroy, Optional } from '@nestjs/common';
import { Kafka } from 'kafkajs';
import type { Producer, ProducerRecord } from 'kafkajs';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaProducerClient } from '../../ports/kafka-producer-client.port';

export type KafkaHeaderValue =
  | string
  | Uint8Array
  | readonly (string | Uint8Array)[]
  | undefined;

export interface KafkaProducerMessage {
  readonly key?: string | Uint8Array | null;
  readonly value?: string | Uint8Array | null;
  readonly timestamp?: string;
  readonly headers?: Readonly<Record<string, KafkaHeaderValue>>;
}

export interface KafkaProducerSendRecord {
  readonly topic: string;
  readonly messages: readonly KafkaProducerMessage[];
}

/**
 * Adaptador de transporte sobre el productor de KafkaJS.
 * Solo traduce registros y cabeceras al formato del cliente; el ciclo de vida
 * de la conexión lo coordina el adaptador de publicación de eventos.
 */
@Injectable()
export class KafkaJsProducerClient
  implements KafkaProducerClient, OnModuleDestroy
{
  private readonly settings: KafkaConnectionSettings;
  private readonly producer: Producer;
  private disconnectPromise: Promise<void> | null = null;
  private connected = false;

  constructor(@Optional() settings?: KafkaConnectionSettings) {
    this.settings = settings ?? KafkaConnectionSettings.fromEnv();

    const clientOptions = this.settings.toClientOptions();
    const retry = {
      retries: this.settings.retryAttempts,
      initialRetryTime: this.settings.retryInitialDelayMs,
      maxRetryTime: this.settings.retryMaxDelayMs,
    };

    const kafka = new Kafka({
      clientId: clientOptions.clientId,
      brokers: [...clientOptions.brokers],
      connectionTimeout: clientOptions.connectionTimeout,
      requestTimeout: clientOptions.requestTimeout,
      retry,
    });

    this.producer = kafka.producer({
      idempotent: true,
      maxInFlightRequests: 5,
      retry,
    });
  }

  /** Primitiva de transporte exigida por el puerto; no guarda estado de reintento. */
  async connect(): Promise<void> {
    throw new Error('TODO(reto): connect');
  }

  send(record: KafkaProducerSendRecord): Promise<any>;
  send(
    topic: string,
    messages: readonly KafkaProducerMessage[],
  ): Promise<any>;
  async send(
    recordOrTopic: KafkaProducerSendRecord | string,
    messages?: readonly KafkaProducerMessage[],
  ): Promise<any> {
    const record: KafkaProducerSendRecord =
      typeof recordOrTopic === 'string'
        ? { topic: recordOrTopic, messages: messages ?? [] }
        : recordOrTopic;

    this.validateRecord(record);

    if (!this.connected) {
      await this.connect();
    }

    const request: ProducerRecord = {
      topic: record.topic.trim(),
      messages: record.messages.map((message) => ({
        key: this.toKafkaValue(message.key),
        value: this.toKafkaValue(message.value),
        timestamp: message.timestamp,
        headers: this.toKafkaHeaders(message.headers),
      })),
      // Espera la confirmación de todas las réplicas sincronizadas.
      acks: -1,
      timeout: this.settings.requestTimeoutMs,
    };

    return this.producer.send(request);
  }

  async disconnect(): Promise<void> {
    if (this.disconnectPromise) {
      return this.disconnectPromise;
    }

    this.disconnectPromise = this.closeProducer();
    try {
      await this.disconnectPromise;
    } finally {
      this.disconnectPromise = null;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.disconnect();
  }

  private async closeProducer(): Promise<void> {
    if (!this.connected) {
      return;
    }

    try {
      await this.producer.disconnect();
    } finally {
      this.connected = false;
    }
  }

  private validateRecord(record: KafkaProducerSendRecord): void {
    if (!record || typeof record.topic !== 'string' || !record.topic.trim()) {
      throw new TypeError('El topic de Kafka es obligatorio.');
    }

    if (!Array.isArray(record.messages) || record.messages.length === 0) {
      throw new RangeError(
        'La publicación de Kafka debe contener al menos un mensaje.',
      );
    }
  }

  private toKafkaValue(
    value: string | Uint8Array | null | undefined,
  ): string | Buffer | null {
    if (value === null || value === undefined) {
      return null;
    }

    return typeof value === 'string' ? value : Buffer.from(value);
  }

  private toKafkaHeaders(
    headers: Readonly<Record<string, KafkaHeaderValue>> | undefined,
  ): Record<string, string | Buffer | Array<string | Buffer>> | undefined {
    if (!headers) {
      return undefined;
    }

    const normalized: Record<
      string,
      string | Buffer | Array<string | Buffer>
    > = {};

    for (const [key, value] of Object.entries(headers)) {
      if (value === undefined) {
        continue;
      }

      if (typeof value === 'string') {
        normalized[key] = value;
        continue;
      }

      if (value instanceof Uint8Array) {
        normalized[key] = Buffer.from(value);
        continue;
      }

      normalized[key] = value.map((entry) =>
        typeof entry === 'string' ? entry : Buffer.from(entry),
      );
    }

    return normalized;
  }
}

export { KafkaJsProducerClient as KafkajsProducerClient };
export default KafkaJsProducerClient;