import { Transform } from 'class-transformer';
import {
  IsIn,
  IsISO8601,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  ORDER_STATUS_VALUES,
  normalizeOrderStatus,
} from './order-status.catalog';
import { OrderStatusEvent } from './order-status-event.model';

export interface PublishOrderStatusCommandInput {
  eventId: string;
  orderId: string;
  status: string;
  occurredAt: string;
}

function trimValue(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

function normalizeStatusForValidation(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  try {
    return normalizeOrderStatus(value);
  } catch {
    return value;
  }
}

export class PublishOrderStatusCommand {
  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  eventId: string;

  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  orderId: string;

  @Transform(({ value }) => normalizeStatusForValidation(value))
  @IsString()
  @IsIn([...ORDER_STATUS_VALUES], {
    message: `status debe ser uno de: ${ORDER_STATUS_VALUES.join(', ')}`,
  })
  status: string;

  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
    message: 'occurredAt debe incluir zona horaria ISO-8601.',
  })
  occurredAt: string;

  constructor(input?: PublishOrderStatusCommandInput) {
    this.eventId = input?.eventId ?? '';
    this.orderId = input?.orderId ?? '';
    this.status = input?.status ?? '';
    this.occurredAt = input?.occurredAt ?? '';
  }

  static from(input: PublishOrderStatusCommandInput): PublishOrderStatusCommand {
    return new PublishOrderStatusCommand({
      eventId: input.eventId,
      orderId: input.orderId,
      status: input.status,
      occurredAt: input.occurredAt,
    });
  }

  toEvent(): OrderStatusEvent {
    return new OrderStatusEvent({
      eventId: this.eventId,
      orderId: this.orderId,
      status: this.status,
      occurredAt: this.occurredAt,
    });
  }

  toJSON(): PublishOrderStatusCommandInput {
    return {
      eventId: this.eventId.trim(),
      orderId: this.orderId.trim(),
      status: normalizeOrderStatus(this.status),
      occurredAt: new Date(this.occurredAt).toISOString(),
    };
  }
}