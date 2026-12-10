import { Injectable, InjectionToken } from '@angular/core';
import { OrderEventsGatewayError } from './order-events-gateway.error';

export type EventSourceLike = Pick<
  EventSource,
  'close' | 'addEventListener' | 'removeEventListener'
> & {
  onopen: ((event: Event) => void) | null;
  onmessage: ((event: MessageEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  readonly readyState: number;
  readonly url: string;
  readonly withCredentials: boolean;
};

/**
 * Aísla el acceso a la API EventSource del navegador. En pruebas se reemplaza
 * por una factoría que devuelve un doble sin abrir conexiones reales.
 */
@Injectable({ providedIn: 'root' })
export class EventSourceFactory {
  create(url: string, init?: EventSourceInit): EventSource {
    return this.open(url, init);
  }

  createEventSource(url: string, init?: EventSourceInit): EventSource {
    return this.open(url, init);
  }

  open(url: string, init?: EventSourceInit): EventSource {
    const EventSourceConstructor = globalThis.EventSource;

    if (typeof EventSourceConstructor !== 'function') {
      throw new OrderEventsGatewayError(
        'El entorno actual no dispone de la API EventSource.',
        {
          kind: 'configuration',
          operation: 'streamOrderEvents',
          context: { url },
        },
      );
    }

    try {
      return init === undefined
        ? new EventSourceConstructor(url)
        : new EventSourceConstructor(url, init);
    } catch (error) {
      throw new OrderEventsGatewayError(
        'No fue posible abrir el flujo de eventos de órdenes.',
        {
          kind: 'transport',
          operation: 'streamOrderEvents',
          cause: error,
          context: { url },
        },
      );
    }
  }
}

export const EVENT_SOURCE_FACTORY = new InjectionToken<EventSourceFactory>(
  'EVENT_SOURCE_FACTORY',
  {
    providedIn: 'root',
    factory: () => new EventSourceFactory(),
  },
);

export const ORDER_EVENT_SOURCE_FACTORY = EVENT_SOURCE_FACTORY;