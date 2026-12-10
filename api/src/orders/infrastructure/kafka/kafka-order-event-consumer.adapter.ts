// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaMessageMetadata } from '../../domain/kafka-message-metadata.model';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { KafkaConsumerClient } from '../../ports/kafka-consumer-client.port';
import { OrderEventHandler } from '../../ports/order-event-handler.port';

interface KafkaConsumerTransport {
  connect(): Promise<void>;
  subscribe(topic: string): Promise<void>;
  run(handler: (payload: unknown) => Promise<void>): Promise<void>;
  disconnect(): Promise<void>;
}

@Injectable()
export class KafkaOrderEventConsumer {
  private readonly logger = new Logger(KafkaOrderEventConsumer.name);
  private running = false;

  constructor(
    private readonly client: KafkaConsumerClient,
    private readonly settings: KafkaConnectionSettings,
    private readonly eventHandler: OrderEventHandler,
  ) {}

  async start(): Promise<void> {
    throw new Error('TODO(reto): start');
  }

  async stop(): Promise<void> {
    throw new Error('TODO(reto): stop');
  }

  async handleMessage(payload: unknown): Promise<void> {
    throw new Error('TODO(reto): handleMessage');
  }

  deserialize(payload: unknown): OrderStatusEvent {
    throw new Error('TODO(reto): deserialize');
  }

  private get transport(): KafkaConsumerTransport {
    return this.client as unknown as KafkaConsumerTransport;
  }

  private extractValue(payload: unknown): string {
    throw new Error('TODO(reto): extractValue');
  }

  private unwrapMessage(
    source: Record<string, unknown>,
  ): Record<string, unknown> {
    throw new Error('TODO(reto): unwrapMessage');
  }

  private readEnvelopeField(
    envelope: Record<string, unknown>,
    field: string,
  ): string {
    throw new Error('TODO(reto): readEnvelopeField');
  }

  private buildMetadata(payload: unknown): KafkaMessageMetadata {
    throw new Error('TODO(reto): buildMetadata');
  }
}