import {
  Injectable,
  Logger,
  Module,
  type OnApplicationBootstrap,
  type OnApplicationShutdown,
} from '@nestjs/common';
import { OrderEventProjectionService } from './orders/application/order-event-projection.service';
import { OrderEventPublisher } from './orders/application/order-event-publisher.service';
import { KafkaConnectionSettings } from './orders/domain/kafka-connection-settings.model';
import { KafkaEventProducer } from './orders/infrastructure/kafka/kafka-event-producer.adapter';
import { KafkaOrderEventConsumer } from './orders/infrastructure/kafka/kafka-order-event-consumer.adapter';
import { KafkaJsConsumerClient } from './orders/infrastructure/kafka/kafkajs-consumer.client';
import { KafkaJsProducerClient } from './orders/infrastructure/kafka/kafkajs-producer.client';
import { KafkaConsumerClient } from './orders/ports/kafka-consumer-client.port';
import { KafkaProducerClient } from './orders/ports/kafka-producer-client.port';
import { OrderEventHandler } from './orders/ports/order-event-handler.port';
import { OrderEventsQuery } from './orders/ports/order-events-query.port';
import { OrderStatusEventSink } from './orders/ports/order-status-event-sink.port';
import { OrderEventsIngestionController } from './orders/presentation/http/order-events-ingestion.controller';
import { OrderEventsController } from './orders/presentation/http/order-events.controller';

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.stack ?? error.message;
  }

  return String(error);
}

@Injectable()
class KafkaConsumerLifecycle
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger(KafkaConsumerLifecycle.name);
  private consumerStart: Promise<void> | null = null;

  constructor(private readonly consumer: KafkaOrderEventConsumer) {}

  onApplicationBootstrap(): void {
    this.consumerStart = this.startConsumer();
  }

  async onApplicationShutdown(): Promise<void> {
    if (this.consumerStart) {
      await this.consumerStart;
    }

    try {
      await this.consumer.stop();
      this.logger.log('Kafka consumer stopped.');
    } catch (error) {
      this.logger.warn(
        `Kafka consumer shutdown reported an error: ${describeError(error)}`,
      );
    }
  }

  private async startConsumer(): Promise<void> {
    try {
      await this.consumer.start();
      this.logger.log('Kafka consumer started.');
    } catch (error) {
      this.logger.error(
        `Kafka consumer could not be started: ${describeError(error)}`,
      );
    }
  }
}

@Module({
  controllers: [OrderEventsController, OrderEventsIngestionController],
  providers: [
    {
      provide: KafkaConnectionSettings,
      useFactory: (): KafkaConnectionSettings =>
        KafkaConnectionSettings.fromEnvironment(),
    },
    KafkaJsProducerClient,
    {
      provide: KafkaProducerClient,
      useExisting: KafkaJsProducerClient,
    },
    KafkaJsConsumerClient,
    {
      provide: KafkaConsumerClient,
      useExisting: KafkaJsConsumerClient,
    },
    KafkaEventProducer,
    {
      provide: OrderStatusEventSink,
      useExisting: KafkaEventProducer,
    },
    OrderEventProjectionService,
    {
      provide: OrderEventHandler,
      useExisting: OrderEventProjectionService,
    },
    {
      provide: OrderEventsQuery,
      useExisting: OrderEventProjectionService,
    },
    OrderEventPublisher,
    KafkaOrderEventConsumer,
    KafkaConsumerLifecycle,
  ],
})
export class AppModule {}