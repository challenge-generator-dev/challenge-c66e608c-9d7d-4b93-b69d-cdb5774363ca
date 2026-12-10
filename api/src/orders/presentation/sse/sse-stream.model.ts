import { OrderStatusEvent } from '../../domain/order-status-event.model';

export const SSE_CONTENT_TYPE = 'text/event-stream; charset=utf-8';
export const SSE_CACHE_CONTROL = 'no-cache, no-transform';
export const SSE_DEFAULT_HEARTBEAT_MS = 15000;
export const SSE_DEFAULT_RETRY_MS = 3000;
export const SSE_DEFAULT_EVENT_NAME = 'order-status';

export interface SseStreamOptions {
  heartbeatIntervalMs?: number;
  retryMs?: number;
  eventName?: string;
}

export type SseStreamState = 'idle' | 'open' | 'closed';

/**
 * Contrato del flujo SSE que consume la capa de presentación.
 * La implementación concreta decide cómo escribir en el transporte.
 */
export interface SseStream {
  readonly state: SseStreamState;
  readonly isOpen: boolean;
  open(): void;
  writeEvent(event: OrderStatusEvent): void;
  heartbeat(): void;
  close(): void;
  onClose(listener: () => void): void;
  write?(chunk: string): void;
  send?(chunk: string): void;
}

function normalizeInterval(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value) || value < 0) {
    return fallback;
  }
  return Math.floor(value);
}

export function normalizeSseStreamOptions(
  options: SseStreamOptions = {},
): Required<SseStreamOptions> {
  const eventName =
    typeof options.eventName === 'string' && options.eventName.trim().length > 0
      ? options.eventName.trim()
      : SSE_DEFAULT_EVENT_NAME;

  return {
    heartbeatIntervalMs: normalizeInterval(
      options.heartbeatIntervalMs,
      SSE_DEFAULT_HEARTBEAT_MS,
    ),
    retryMs: normalizeInterval(options.retryMs, SSE_DEFAULT_RETRY_MS),
    eventName,
  };
}

/**
 * Serializa un evento de dominio al formato SSE: el campo data siempre
 * contiene el OrderStatusEvent completo como JSON en una sola línea.
 */
export function serializeOrderStatusEvent(
  event: OrderStatusEvent,
  eventName: string = SSE_DEFAULT_EVENT_NAME,
): string {
  const payload = JSON.stringify(event.toJSON());
  return (
    'id: ' +
    event.eventId +
    '\n' +
    'event: ' +
    eventName +
    '\n' +
    'data: ' +
    payload +
    '\n\n'
  );
}

export function serializeSseComment(comment: string): string {
  const sanitized = comment.replace(/\r?\n/g, ' ').trim();
  return ': ' + (sanitized.length > 0 ? sanitized : 'keep-alive') + '\n\n';
}

export function serializeSseRetry(retryMs: number): string {
  return 'retry: ' + Math.max(0, Math.floor(retryMs)) + '\n\n';
}