import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  ServiceUnavailableException,
  ValidationPipe,
} from '@nestjs/common';
import {
  OrderEventPublisher,
  OrderEventValidationError,
} from '../../application/order-event-publisher.service';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../../domain/publish-order-status.command';

const publishCommandValidationPipe = new ValidationPipe({
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: true,
  expectedType: PublishOrderStatusCommand,
});

@Controller('orders')
export class OrderEventsIngestionController {
  constructor(private readonly orderEventPublisher: OrderEventPublisher) {}

  @Post('events')
  @HttpCode(HttpStatus.ACCEPTED)
  async publishOrderStatus(
    @Body(publishCommandValidationPipe)
    command: PublishOrderStatusCommand,
  ): Promise<OrderStatusEvent> {
    let event: OrderStatusEvent;

    try {
      event = command.toEvent();
    } catch {
      throw new BadRequestException(
        'El evento de estado de la orden no es válido.',
      );
    }

    try {
      await this.orderEventPublisher.publish(command);
      return event;
    } catch (error) {
      if (error instanceof OrderEventValidationError) {
        throw new BadRequestException(error.message);
      }

      throw new ServiceUnavailableException(
        'No fue posible publicar el evento de estado de la orden.',
      );
    }
  }
}