import { Injectable, InjectionToken } from '@angular/core';
import {
  ORDER_EVENT_STREAM_PATH,
  ORDER_SNAPSHOT_PATH,
} from '../ports/order-events-gateway.port';

export const DEFAULT_ORDER_EVENTS_API_BASE_URL = 'http://localhost:3000';

export interface OrderEventsEndpointSettingsInput {
  readonly baseUrl?: string;
  readonly apiBaseUrl?: string;
  readonly snapshotPath?: string;
  readonly eventStreamPath?: string;
  readonly orderSnapshotPath?: string;
  readonly orderEventStreamPath?: string;
  readonly ordersPath?: string;
  readonly eventsPath?: string;
  readonly streamPath?: string;
  readonly snapshotUrl?: string;
  readonly eventStreamUrl?: string;
  readonly ordersUrl?: string;
  readonly eventsUrl?: string;
}

function clean(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : undefined;
}

/**
 * Configuración compartida por el adaptador HTTP y la conexión SSE.
 * Todas las propiedades son opcionales para permitir sustituirla con useValue.
 */
@Injectable({ providedIn: 'root' })
export class OrderEventsEndpointSettings {
  readonly baseUrl?: string;
  readonly apiBaseUrl?: string;
  readonly snapshotPath?: string;
  readonly eventStreamPath?: string;
  readonly orderSnapshotPath?: string;
  readonly orderEventStreamPath?: string;
  readonly ordersPath?: string;
  readonly eventsPath?: string;
  readonly streamPath?: string;
  readonly snapshotUrl?: string;
  readonly eventStreamUrl?: string;
  readonly ordersUrl?: string;
  readonly eventsUrl?: string;

  constructor(input: OrderEventsEndpointSettingsInput | string = {}) {
    const settings: OrderEventsEndpointSettingsInput =
      typeof input === 'string' ? { baseUrl: input } : input;

    const baseUrl =
      clean(settings.baseUrl) ??
      clean(settings.apiBaseUrl) ??
      DEFAULT_ORDER_EVENTS_API_BASE_URL;
    const snapshotPath =
      clean(settings.snapshotPath) ??
      clean(settings.orderSnapshotPath) ??
      clean(settings.ordersPath) ??
      ORDER_SNAPSHOT_PATH;
    const eventStreamPath =
      clean(settings.eventStreamPath) ??
      clean(settings.orderEventStreamPath) ??
      clean(settings.eventsPath) ??
      clean(settings.streamPath) ??
      ORDER_EVENT_STREAM_PATH;

    this.baseUrl = baseUrl;
    this.apiBaseUrl = baseUrl;
    this.snapshotPath = snapshotPath;
    this.orderSnapshotPath = snapshotPath;
    this.ordersPath = snapshotPath;
    this.eventStreamPath = eventStreamPath;
    this.orderEventStreamPath = eventStreamPath;
    this.eventsPath = eventStreamPath;
    this.streamPath = eventStreamPath;
    this.snapshotUrl = clean(settings.snapshotUrl) ?? clean(settings.ordersUrl);
    this.ordersUrl = this.snapshotUrl;
    this.eventStreamUrl =
      clean(settings.eventStreamUrl) ?? clean(settings.eventsUrl);
    this.eventsUrl = this.eventStreamUrl;
  }
}

export const DEFAULT_ORDER_EVENTS_ENDPOINT_SETTINGS = Object.freeze({
  baseUrl: DEFAULT_ORDER_EVENTS_API_BASE_URL,
  apiBaseUrl: DEFAULT_ORDER_EVENTS_API_BASE_URL,
  snapshotPath: ORDER_SNAPSHOT_PATH,
  eventStreamPath: ORDER_EVENT_STREAM_PATH,
});

export const ORDER_EVENTS_ENDPOINT_SETTINGS =
  new InjectionToken<OrderEventsEndpointSettings>(
    'ORDER_EVENTS_ENDPOINT_SETTINGS',
    {
      providedIn: 'root',
      factory: () => new OrderEventsEndpointSettings(),
    },
  );

export const ORDER_EVENTS_ENDPOINT_SETTINGS_TOKEN =
  ORDER_EVENTS_ENDPOINT_SETTINGS;

export function resolveOrderEventsEndpointUrl(
  baseUrl: string,
  path: string,
): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBaseUrl}${normalizedPath}`;
}

export function resolveOrderSnapshotUrl(
  settings: OrderEventsEndpointSettings = new OrderEventsEndpointSettings(),
): string {
  return (
    settings.snapshotUrl ??
    resolveOrderEventsEndpointUrl(
      settings.baseUrl ?? DEFAULT_ORDER_EVENTS_API_BASE_URL,
      settings.snapshotPath ?? ORDER_SNAPSHOT_PATH,
    )
  );
}

export function resolveOrderEventStreamUrl(
  settings: OrderEventsEndpointSettings = new OrderEventsEndpointSettings(),
): string {
  return (
    settings.eventStreamUrl ??
    resolveOrderEventsEndpointUrl(
      settings.baseUrl ?? DEFAULT_ORDER_EVENTS_API_BASE_URL,
      settings.eventStreamPath ?? ORDER_EVENT_STREAM_PATH,
    )
  );
}