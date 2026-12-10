export type OrderEventsGatewayErrorKind =
  | 'transport'
  | 'http'
  | 'parse'
  | 'configuration'
  | 'unknown';

export interface OrderEventsGatewayErrorOptions {
  readonly kind?: OrderEventsGatewayErrorKind;
  readonly status?: number | null;
  readonly cause?: unknown;
  readonly operation?: string;
  readonly context?: Readonly<Record<string, unknown>>;
}

/* Error único del adaptador de eventos. La conversión de errores desconocidos
   a este tipo pertenece al gateway del navegador, no a este archivo. */

function isErrorKind(value: unknown): value is OrderEventsGatewayErrorKind {
  return (
    value === 'transport' ||
    value === 'http' ||
    value === 'parse' ||
    value === 'configuration' ||
    value === 'unknown'
  );
}

function isErrorOptions(value: unknown): value is OrderEventsGatewayErrorOptions {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'kind' in value ||
    'operation' in value ||
    'context' in value ||
    ('cause' in value && !('message' in value))
  );
}

function readStatus(value: unknown): number | null {
  if (typeof value !== 'object' || value === null || !('status' in value)) {
    return null;
  }

  const status = (value as { status?: unknown }).status;
  return typeof status === 'number' ? status : null;
}

export class OrderEventsGatewayError extends Error {
  readonly kind: OrderEventsGatewayErrorKind;
  readonly status: number | null;
  readonly operation: string | null;
  readonly context: Readonly<Record<string, unknown>> | null;
  readonly originalCause: unknown;

  constructor(
    message: string,
    optionsOrKind?: OrderEventsGatewayErrorOptions | OrderEventsGatewayErrorKind | unknown,
    cause?: unknown,
  ) {
    const options: OrderEventsGatewayErrorOptions = isErrorKind(optionsOrKind)
      ? { kind: optionsOrKind, cause }
      : isErrorOptions(optionsOrKind)
        ? optionsOrKind
        : { cause: optionsOrKind ?? cause };

    super(
      message,
      options.cause === undefined ? undefined : { cause: options.cause },
    );

    this.name = 'OrderEventsGatewayError';
    this.kind = options.kind ?? 'unknown';
    this.status = options.status ?? readStatus(options.cause);
    this.operation = options.operation ?? null;
    this.context = options.context ?? null;
    this.originalCause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  get retryable(): boolean {
    return this.kind === 'transport' || this.status === null || this.status >= 500;
  }
}

export function isOrderEventsGatewayError(
  value: unknown,
): value is OrderEventsGatewayError {
  return value instanceof OrderEventsGatewayError;
}