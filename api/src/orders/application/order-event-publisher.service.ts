// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import * as OrderStatusCatalog from '../domain/order-status.catalog';
import { OrderStatusEvent } from '../domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../domain/publish-order-status.command';
import { OrderStatusEventSink } from '../ports/order-status-event-sink.port';

export class OrderEventValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderEventValidationError';
    Object.setPrototypeOf(this, OrderEventValidationError.prototype);
  }
}

@Injectable()
export class OrderEventPublisher {
  constructor(private readonly eventSink: OrderStatusEventSink) {}

  async publish(command: PublishOrderStatusCommand): Promise<void> {
    throw new Error('TODO(reto): publish');
  }

  private validate(command: PublishOrderStatusCommand): void {
    throw new Error('TODO(reto): validate');
  }

  private buildEvent(command: PublishOrderStatusCommand): OrderStatusEvent {
    throw new Error('TODO(reto): buildEvent');
  }
}