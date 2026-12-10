// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { HttpClient } from '@angular/common/http';
import { Injectable, Optional } from '@angular/core';
import { Observable, firstValueFrom, from } from 'rxjs';
import type { OrderProjection } from '../domain/order-projection.model';
import {
  validateOrderStatusEvent,
  type OrderStatusEvent,
} from '../domain/order-status-event.model';
import {
  ORDER_EVENT_STREAM_PATH,
  ORDER_SNAPSHOT_PATH,
  type OrderEventsGateway,
} from '../ports/order-events-gateway.port';
import { EventSourceFactory } from './event-source.factory';
import { OrderEventsEndpointSettings } from './order-events-endpoint.settings';
import { OrderEventsGatewayError } from './order-events-gateway.error';

@Injectable({ providedIn: 'root' })
export class BrowserOrderEventsGateway implements OrderEventsGateway {
  private activeStreamCancel: (() => void) | null = null;

  constructor(
    private readonly http: HttpClient,
    @Optional()
    private readonly eventSourceFactory: EventSourceFactory | null = null,
    @Optional()
    private readonly settings: OrderEventsEndpointSettings | null = null,
  ) {}

  async getSnapshot(): Promise<OrderProjection[]> {
    throw new Error('TODO(reto): getSnapshot');
  }

  getOrderSnapshot(): Observable<OrderProjection[]> {
    throw new Error('TODO(reto): getOrderSnapshot');
  }

  connect(
    onEvent: (event: OrderStatusEvent) => void,
    onError: (error: Error) => void,
  ): () => void {
    throw new Error('TODO(reto): connect');
  }

  streamOrderEvents(): Observable<OrderStatusEvent> {
    throw new Error('TODO(reto): streamOrderEvents');
  }

  closeEventStream(): void {
    throw new Error('TODO(reto): closeEventStream');
  }

  parseEvent(raw: unknown): OrderStatusEvent {
    throw new Error('TODO(reto): parseEvent');
  }

  private openEventSource(url: string): EventSource {
    throw new Error('TODO(reto): openEventSource');
  }

  private resolveSnapshotUrl(): string {
    throw new Error('TODO(reto): resolveSnapshotUrl');
  }

  private resolveEventStreamUrl(): string {
    throw new Error('TODO(reto): resolveEventStreamUrl');
  }

  private resolveBaseUrl(): string {
    throw new Error('TODO(reto): resolveBaseUrl');
  }

  private readSetting(keys: readonly string[]): string | null {
    throw new Error('TODO(reto): readSetting');
  }

  private readSettingFrom(
    source: unknown,
    keys: readonly string[],
  ): string | null {
    throw new Error('TODO(reto): readSettingFrom');
  }

  private isAbsoluteUrl(value: string): boolean {
    throw new Error('TODO(reto): isAbsoluteUrl');
  }

  private joinUrl(baseUrl: string, path: string): string {
    throw new Error('TODO(reto): joinUrl');
  }

  private createGatewayError(
    message: string,
    cause: unknown,
  ): OrderEventsGatewayError {
    throw new Error('TODO(reto): createGatewayError');
  }

  private toError(value: unknown): Error {
    throw new Error('TODO(reto): toError');
  }
}