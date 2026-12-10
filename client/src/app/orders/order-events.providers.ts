import { type EnvironmentProviders, type Provider } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

import { OrderEventsService } from './application/order-events.service';
import { BrowserOrderEventsGateway } from './infrastructure/browser-order-events.gateway';
import { EventSourceFactory } from './infrastructure/event-source.factory';
import {
  OrderEventsEndpointSettings,
  type OrderEventsEndpointSettingsInput,
} from './infrastructure/order-events-endpoint.settings';
import {
  ORDER_EVENTS_GATEWAY,
  ORDER_EVENT_STREAM_PATH,
  ORDER_SNAPSHOT_PATH,
  type OrderEventsGateway,
} from './ports/order-events-gateway.port';
import {
  ORDER_EVENTS_VIEW_MODEL,
  type OrderEventsViewModel,
} from './ports/order-events-view-model.port';

export const ORDER_EVENTS_API_BASE_URL = 'http://localhost:3000';

// Composición de endpoints del feature: mismo origen para HTTP y SSE.
export function createOrderEventsEndpointSettings(
  overrides: OrderEventsEndpointSettingsInput | string = {},
): OrderEventsEndpointSettings {
  if (typeof overrides === 'string') {
    return new OrderEventsEndpointSettings({
      baseUrl: overrides,
      snapshotPath: ORDER_SNAPSHOT_PATH,
      eventStreamPath: ORDER_EVENT_STREAM_PATH,
    });
  }

  return new OrderEventsEndpointSettings({
    baseUrl: ORDER_EVENTS_API_BASE_URL,
    snapshotPath: ORDER_SNAPSHOT_PATH,
    eventStreamPath: ORDER_EVENT_STREAM_PATH,
    ...overrides,
  });
}

export const ORDER_EVENTS_ENDPOINT_SETTINGS = createOrderEventsEndpointSettings();

// Registra adaptador, servicio de aplicación y el mismo view model para el tablero.
// La orquestación SSE -> instantánea la ejecuta OrderEventsService al iniciar el componente.
export function provideOrderEventsFeature(
  settings: OrderEventsEndpointSettings = ORDER_EVENTS_ENDPOINT_SETTINGS,
): Array<Provider | EnvironmentProviders> {
  return [
    provideHttpClient(),
    {
      provide: OrderEventsEndpointSettings,
      useValue: settings,
    },
    {
      provide: EventSourceFactory,
      useClass: EventSourceFactory,
    },
    {
      provide: ORDER_EVENTS_GATEWAY,
      useClass: BrowserOrderEventsGateway,
    } satisfies Provider,
    {
      provide: OrderEventsService,
      useClass: OrderEventsService,
    } satisfies Provider,
    {
      provide: ORDER_EVENTS_VIEW_MODEL,
      useExisting: OrderEventsService,
    } satisfies Provider,
  ];
}

export const ORDER_EVENTS_FEATURE_PROVIDERS = provideOrderEventsFeature();

export type OrderEventsFeatureGateway = OrderEventsGateway;
export type OrderEventsFeatureViewModel = OrderEventsViewModel;