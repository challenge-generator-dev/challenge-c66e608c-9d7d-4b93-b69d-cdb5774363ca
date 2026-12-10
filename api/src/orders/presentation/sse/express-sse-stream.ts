import { OrderStatusEvent } from '../../domain/order-status-event.model';
import {
  SSE_CACHE_CONTROL,
  SSE_CONTENT_TYPE,
  SseStream,
  SseStreamOptions,
  SseStreamState,
  normalizeSseStreamOptions,
  serializeOrderStatusEvent,
  serializeSseComment,
  serializeSseRetry,
} from './sse-stream.model';

export * from './sse-stream.model';

/**
 * Superficie mínima del canal HTTP que el flujo SSE necesita.
 * Se declara de forma estructural para no acoplar este adaptador al tipo
 * del framework HTTP: cualquier transporte que cumpla esta forma sirve.
 */
export interface SseTransportHandle {
  readonly writableEnded: boolean;
  readonly destroyed: boolean;
  readonly headersSent: boolean;
  setHeader(name: string, value: string): unknown;
  writeHead(statusCode: number, headers: Record<string, string>): unknown;
  write(chunk: string): unknown;
  end(): unknown;
  once(event: string, listener: () => void): unknown;
  on(event: string, listener: () => void): unknown;
  flushHeaders?: () => void;
}

/**
 * Implementación del flujo SSE sobre un canal HTTP de salida.
 * Centraliza cabeceras, serialización, heartbeat y liberación de recursos.
 */
export class ExpressSseStream implements SseStream {
  private currentState: SseStreamState = 'idle';
  private heartbeatTimer: NodeJS.Timeout | null = null;
  private options: Required<SseStreamOptions>;
  private readonly closeListeners = new Set<() => void>();

  constructor(
    private readonly transport: SseTransportHandle,
    options: SseStreamOptions = {},
  ) {
    this.options = normalizeSseStreamOptions(options);
    this.bindTransportLifecycle();
  }

  get state(): SseStreamState {
    return this.currentState;
  }

  get isOpen(): boolean {
    return (
      this.currentState === 'open' &&
      !this.transport.writableEnded &&
      !this.transport.destroyed
    );
  }

  open(): void {
    if (this.currentState === 'closed') {
      return;
    }
    if (this.currentState === 'idle') {
      this.applySseHeaders();
      this.currentState = 'open';
      this.write(serializeSseRetry(this.options.retryMs));
    }
    this.startHeartbeat();
  }

  writeEvent(event: OrderStatusEvent): void {
    if (this.currentState === 'idle') {
      this.open();
    }
    if (this.currentState !== 'open') {
      return;
    }
    this.write(serializeOrderStatusEvent(event, this.options.eventName));
  }

  heartbeat(): void {
    if (this.currentState !== 'open') {
      return;
    }
    this.write(serializeSseComment('keep-alive ' + new Date().toISOString()));
  }

  close(): void {
    if (this.currentState === 'closed') {
      return;
    }
    this.currentState = 'closed';
    this.stopHeartbeat();
    if (!this.transport.writableEnded && !this.transport.destroyed) {
      this.transport.end();
    }
    this.notifyCloseListeners();
    this.closeListeners.clear();
  }

  onClose(listener: () => void): void {
    if (this.currentState === 'closed') {
      listener();
      return;
    }
    this.closeListeners.add(listener);
  }

  addCloseListener(listener: () => void): void {
    this.onClose(listener);
  }

  removeCloseListener(listener: () => void): void {
    this.closeListeners.delete(listener);
  }

  startHeartbeat(intervalMs: number = this.options.heartbeatIntervalMs): void {
    this.stopHeartbeat();
    if (intervalMs <= 0 || this.currentState === 'closed') {
      return;
    }
    this.heartbeatTimer = setInterval(() => this.heartbeat(), intervalMs);
    if (typeof this.heartbeatTimer.unref === 'function') {
      this.heartbeatTimer.unref();
    }
  }

  stopHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  applySseHeaders(): void {
    this.setHeader('Content-Type', SSE_CONTENT_TYPE);
    this.setHeader('Cache-Control', SSE_CACHE_CONTROL);
    this.setHeader('Connection', 'keep-alive');
    this.setHeader('X-Accel-Buffering', 'no');
    this.flushHeaders();
  }

  setHeader(name: string, value: string): this {
    if (!this.transport.headersSent) {
      this.transport.setHeader(name, value);
    }
    return this;
  }

  header(name: string, value: string): this {
    return this.setHeader(name, value);
  }

  writeHead(statusCode: number, headers: Record<string, string>): this {
    if (!this.transport.headersSent) {
      this.transport.writeHead(statusCode, headers);
    }
    return this;
  }

  write(chunk: string): void {
    if (this.transport.writableEnded || this.transport.destroyed) {
      return;
    }
    this.transport.write(chunk);
  }

  send(chunk: string): void {
    this.write(chunk);
  }

  end(): void {
    this.close();
  }

  on(event: string, listener: () => void): this {
    this.transport.on(event, listener);
    return this;
  }

  private flushHeaders(): void {
    if (typeof this.transport.flushHeaders === 'function') {
      this.transport.flushHeaders();
    }
  }

  private bindTransportLifecycle(): void {
    this.transport.once('close', () => this.handleTransportClosed());
    this.transport.once('finish', () => this.handleTransportClosed());
    this.transport.once('error', () => this.handleTransportClosed());
  }

  private handleTransportClosed(): void {
    if (this.currentState === 'closed') {
      return;
    }
    this.currentState = 'closed';
    this.stopHeartbeat();
    this.notifyCloseListeners();
    this.closeListeners.clear();
  }

  private notifyCloseListeners(): void {
    for (const listener of [...this.closeListeners]) {
      try {
        listener();
      } catch {
        // La limpieza de un suscriptor no debe bloquear el cierre del stream.
      }
    }
  }
}

export function createExpressSseStream(
  transport: SseTransportHandle,
  options: SseStreamOptions = {},
): ExpressSseStream {
  return new ExpressSseStream(transport, options);
}

export default ExpressSseStream;