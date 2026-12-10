// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';
import { OrderProjection } from '../domain/order-projection.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';
import { OrderEventHandler } from '../ports/order-event-handler.port';
import { OrderEventsQuery } from '../ports/order-events-query.port';

@Injectable()
export class OrderEventProjectionService
  implements OrderEventHandler, OrderEventsQuery
{
  private readonly projections = new Map<string, OrderProjection>();
  private readonly appliedEventIds = new Set<string>();
  private readonly listeners = new Set<(event: OrderStatusEvent) => void>();

  async handle(
    event: OrderStatusEvent,
    metadata: KafkaMessageMetadata,
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  async snapshot(): Promise<OrderProjection[]> {
    throw new Error('TODO(reto): snapshot');
  }

  subscribe(listener: (event: OrderStatusEvent) => void): () => void {
    throw new Error('TODO(reto): subscribe');
  }

  private isDuplicate(event: OrderStatusEvent): boolean {
    throw new Error('TODO(reto): isDuplicate');
  }

  private isStale(event: OrderStatusEvent): boolean {
    throw new Error('TODO(reto): isStale');
  }

  private notifyListeners(event: OrderStatusEvent): void {
    throw new Error('TODO(reto): notifyListeners');
  }
}