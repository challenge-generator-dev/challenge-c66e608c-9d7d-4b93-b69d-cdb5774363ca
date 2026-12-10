// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaPublishError } from '../../domain/kafka-publish-error.model';
import {
  OrderStatusEvent,
  SerializedOrderEventMessage,
} from '../../domain/order-status-event.model';
import { KafkaProducerClient } from '../../ports/kafka-producer-client.port';

interface KafkaProducerSendRecord {
  topic: string;
  messages: SerializedOrderEventMessage[];
}

interface KafkaProducerTransport {
  connect(): Promise<void>;
  send(record: KafkaProducerSendRecord): Promise<unknown>;
  disconnect(): Promise<void>;
}

type KafkaPublishErrorConstructor = new (
  message: string,
  options?: { cause?: unknown },
) => KafkaPublishError;

function buildPublishError(message: string, cause: unknown): KafkaPublishError {
  const reason = cause instanceof Error ? cause.message : String(cause);
  const ErrorType = KafkaPublishError as unknown as KafkaPublishErrorConstructor;
  const error = new ErrorType(`${message} Causa: ${reason}`, { cause });

  try {
    Object.defineProperty(error, 'cause', {
      value: cause,
      configurable: true,
      writable: true,
      enumerable: false,
    });
  } catch {
    // El error conserva al menos el mensaje si el runtime no permite redefinir cause.
  }

  return error;
}

@Injectable()
export class KafkaEventProducer {
  private readonly logger = new Logger(KafkaEventProducer.name);
  private connectionPromise: Promise<void> | null = null;

  constructor(
    private readonly client: KafkaProducerClient,
    private readonly settings: KafkaConnectionSettings,
  ) {}

  async publish(event: OrderStatusEvent): Promise<void> {
    throw new Error('TODO(reto): publish');
  }

  private get transport(): KafkaProducerTransport {
    return this.client as unknown as KafkaProducerTransport;
  }

  private async ensureConnected(): Promise<void> {
    throw new Error('TODO(reto): ensureConnected');
  }

  private async openConnection(): Promise<void> {
    throw new Error('TODO(reto): openConnection');
  }

  private serialize(event: OrderStatusEvent): SerializedOrderEventMessage {
    throw new Error('TODO(reto): serialize');
  }
}