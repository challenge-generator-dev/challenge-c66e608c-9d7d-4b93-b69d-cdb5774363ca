// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Consumer,
  EachMessagePayload,
  IHeaders,
  Kafka,
  KafkaConfig,
  logLevel,
} from 'kafkajs';
import { Injectable, Logger, OnModuleDestroy, Optional } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaConsumerClient } from '../../ports/kafka-consumer-client.port';

type KafkaMessageHandler = (payload: unknown) => Promise<void>;

interface KafkaConsumerEnvelope {
  topic: string;
  partition: number;
  offset: string;
  key: string | null;
  value: string;
  timestamp: string;
  headers: Record<string, string>;
  message: {
    topic: string;
    partition: number;
    offset: string;
    key: string | null;
    value: string;
    timestamp: string;
    headers: Record<string, string>;
  };
}

/**
 * Adaptador de transporte sobre el consumidor de KafkaJS.
 * Normaliza cada mensaje en un sobre tipado y aísla los fallos por mensaje
 * para que una carga defectuosa no detenga el consumo de la partición.
 */
@Injectable()
export class KafkaJsConsumerClient
  implements KafkaConsumerClient, OnModuleDestroy
{
  private readonly logger = new Logger(KafkaJsConsumerClient.name);
  private readonly settings: KafkaConnectionSettings;
  private readonly kafka: Kafka;
  private readonly consumer: Consumer;
  private connected = false;
  private running = false;
  private handler: KafkaMessageHandler | null = null;

  constructor(@Optional() settings?: KafkaConnectionSettings) {
    this.settings = settings ?? KafkaConnectionSettings.fromEnv();

    const clientOptions = this.settings.toClientOptions();
    const consumerOptions = this.settings.toConsumerOptions();

    const kafkaConfig: KafkaConfig = {
      clientId: clientOptions.clientId,
      brokers: [...clientOptions.brokers],
      connectionTimeout: clientOptions.connectionTimeout,
      requestTimeout: clientOptions.requestTimeout,
      retry: { ...clientOptions.retry },
      logLevel: logLevel.WARN,
    };

    this.kafka = new Kafka(kafkaConfig);
    this.consumer = this.kafka.consumer({
      groupId: consumerOptions.groupId,
      sessionTimeout: consumerOptions.sessionTimeout,
      heartbeatInterval: consumerOptions.heartbeatInterval,
      allowAutoTopicCreation: consumerOptions.allowAutoTopicCreation,
    });
  }

  /** Primitiva de transporte exigida por el puerto. */
  async connect(): Promise<void> {
    throw new Error('TODO(reto): connect');
  }

  /** Suscripción primitiva al topic resuelto; el reparto de eventos lo decide el servicio de proyección. */
  async subscribe(topic: string): Promise<void> {
    throw new Error('TODO(reto): subscribe');
  }

  async run(handler: KafkaMessageHandler): Promise<void> {
    if (typeof handler !== 'function') {
      throw new TypeError('The Kafka consumer requires a message handler.');
    }

    await this.connect();
    this.handler = handler;

    if (this.running) {
      return;
    }

    await this.consumer.run({
      autoCommit: true,
      eachMessage: async (payload: EachMessagePayload) => {
        await this.dispatch(payload);
      },
    });

    this.running = true;
    this.logger.log(
      `Kafka consumer running with group ${this.settings.groupId} on topic ${this.settings.topic}.`,
    );
  }

  async disconnect(): Promise<void> {
    this.handler = null;
    this.running = false;

    if (!this.connected) {
      return;
    }

    this.connected = false;

    try {
      await this.consumer.disconnect();
      this.logger.log('Kafka consumer connection released.');
    } catch (error) {
      this.logger.warn(
        `Kafka consumer disconnect failed: ${this.describeError(error)}`,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.disconnect();
  }

  private resolveTopic(topic: string): string {
    const requested = typeof topic === 'string' ? topic.trim() : '';
    const resolved = requested || this.settings.topic;

    if (!resolved) {
      throw new Error('No Kafka topic configured for the subscription.');
    }

    return resolved;
  }

  private async dispatch(payload: EachMessagePayload): Promise<void> {
    const handler = this.handler;

    if (!handler) {
      return;
    }

    const envelope = this.toEnvelope(payload);

    try {
      if (typeof payload.heartbeat === 'function') {
        await payload.heartbeat();
      }

      await handler(envelope);
    } catch (error) {
      // Un mensaje defectuoso se omite para no detener el consumo de la partición.
      this.logger.error(
        `Failed to process ${envelope.topic}[${envelope.partition}] offset ${envelope.offset}: ${this.describeError(
          error,
        )}`,
      );
    }
  }

  private toEnvelope(payload: EachMessagePayload): KafkaConsumerEnvelope {
    const { topic, partition, message } = payload;
    const offset =
      typeof message.offset === 'string'
        ? message.offset
        : String(message.offset ?? '0');
    const key = this.decodeValue(message.key);
    const value = this.decodeValue(message.value) ?? '';
    const timestamp = this.normalizeTimestamp(message.timestamp);
    const headers = this.normalizeHeaders(message.headers);

    const rawMessage = {
      topic,
      partition,
      offset,
      key,
      value,
      timestamp,
      headers,
    };

    return {
      topic,
      partition,
      offset,
      key,
      value,
      timestamp,
      headers,
      message: rawMessage,
    };
  }

  private decodeValue(
    value: Buffer | Uint8Array | string | null | undefined,
  ): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    if (typeof value === 'string') {
      return value;
    }

    return Buffer.from(value).toString('utf8');
  }

  private normalizeTimestamp(timestamp: string | undefined): string {
    if (typeof timestamp === 'string' && /^\d+$/.test(timestamp.trim())) {
      return String(Number(timestamp.trim()));
    }

    const parsed = timestamp ? Date.parse(timestamp) : Number.NaN;
    return Number.isFinite(parsed) ? String(parsed) : String(Date.now());
  }

  private normalizeHeaders(headers: IHeaders | undefined): Record<string, string> {
    if (!headers) {
      return {};
    }

    const normalized: Record<string, string> = {};

    for (const [name, rawValue] of Object.entries(headers)) {
      const headerValue = Array.isArray(rawValue) ? rawValue[0] : rawValue;
      const decoded = this.decodeValue(headerValue ?? null);

      if (decoded !== null) {
        normalized[name] = decoded;
      }
    }

    return normalized;
  }

  private describeError(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }
}