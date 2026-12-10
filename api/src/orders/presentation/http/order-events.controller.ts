// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { OrderProjection } from '../../domain/order-projection.model';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { OrderEventsQuery } from '../../ports/order-events-query.port';
import { ExpressSseStream } from '../sse/express-sse-stream';
import { SseStream } from '../sse/sse-stream.model';

interface SseStreamLike {
  setHeader?: (name: string, value: string) => void;
  header?: (name: string, value: string) => void;
  writeHead?: (
    statusCode: number,
    headers: Record<string, string>,
  ) => void;
  write?: (chunk: string) => void;
  send?: (chunk: string) => void;
  end?: () => void;
  close?: () => void;
  onClose?: (listener: () => void) => void;
  addCloseListener?: (listener: () => void) => void;
  on?: (event: string, listener: () => void) => void;
}

@Controller()
export class OrderEventsController {
  constructor(private readonly orderEventsQuery: OrderEventsQuery) {}

  @Get('orders')
  @HttpCode(HttpStatus.OK)
  async getSnapshot(): Promise<OrderProjection[]> {
    throw new Error('TODO(reto): Get');
  }

  @Get('orders/events')
  openEventStream(@Res() response: Response): void {
    throw new Error('TODO(reto): Get');
  }

  streamEvents(stream: SseStream): () => void {
    throw new Error('TODO(reto): streamEvents');
  }

  private createSseStream(response: Response): SseStream {
    throw new Error('TODO(reto): createSseStream');
  }

  private applySseHeaders(stream: SseStreamLike): void {
    throw new Error('TODO(reto): applySseHeaders');
  }

  private writeEvent(
    stream: SseStreamLike,
    event: OrderStatusEvent,
  ): void {
    throw new Error('TODO(reto): writeEvent');
  }

  private writeChunk(stream: SseStreamLike, chunk: string): void {
    throw new Error('TODO(reto): writeChunk');
  }

  private registerCloseHandler(
    stream: SseStreamLike,
    listener: () => void,
  ): void {
    throw new Error('TODO(reto): registerCloseHandler');
  }
}