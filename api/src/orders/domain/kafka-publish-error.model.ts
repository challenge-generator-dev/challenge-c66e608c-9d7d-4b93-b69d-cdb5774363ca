export const KAFKA_PUBLISH_ERROR_CODE = 'KAFKA_PUBLISH_FAILED';

export interface KafkaPublishErrorContext {
  readonly eventId?: string;
  readonly orderId?: string;
}

const DEFAULT_PUBLIC_MESSAGE =
  'No se pudo publicar el evento de estado de la orden.';

/**
 * Error de dominio para fallos de publicación. El mensaje público es seguro para
 * respuestas HTTP; la causa original se conserva solo para diagnóstico interno.
 */
export class KafkaPublishError extends Error {
  readonly code: string = KAFKA_PUBLISH_ERROR_CODE;
  readonly eventId?: string;
  readonly orderId?: string;
  readonly retryable: boolean;
  // Nombre distinto de `cause`: Error ya declara `cause` como propiedad pública
  // en ES2022, y redeclararla como privada rompe la compatibilidad de tipos.
  private readonly originalCause?: unknown;

  constructor(
    message: string = DEFAULT_PUBLIC_MESSAGE,
    options: KafkaPublishErrorContext & {
      cause?: unknown;
      retryable?: boolean;
    } = {},
  ) {
    super(normalizePublicMessage(message));
    this.name = 'KafkaPublishError';
    this.eventId = normalizeOptionalIdentifier(options.eventId);
    this.orderId = normalizeOptionalIdentifier(options.orderId);
    this.retryable = options.retryable ?? true;
    this.originalCause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  static from(
    cause: unknown,
    context: KafkaPublishErrorContext = {},
  ): KafkaPublishError {
    return new KafkaPublishError(DEFAULT_PUBLIC_MESSAGE, {
      ...context,
      cause,
      retryable: true,
    });
  }

  static forEvent(
    eventId: string,
    orderId: string,
    cause?: unknown,
  ): KafkaPublishError {
    return new KafkaPublishError(
      `No se pudo publicar el evento ${eventId} de la orden ${orderId}.`,
      { eventId, orderId, cause, retryable: true },
    );
  }

  getCause(): unknown {
    return this.originalCause;
  }

  toLogContext(): Record<string, unknown> {
    return {
      code: this.code,
      eventId: this.eventId ?? null,
      orderId: this.orderId ?? null,
      retryable: this.retryable,
      cause: describeCause(this.originalCause),
    };
  }

  toJSON(): {
    code: string;
    message: string;
    eventId?: string;
    orderId?: string;
    retryable: boolean;
  } {
    const payload: {
      code: string;
      message: string;
      eventId?: string;
      orderId?: string;
      retryable: boolean;
    } = {
      code: this.code,
      message: this.message,
      retryable: this.retryable,
    };

    if (this.eventId) {
      payload.eventId = this.eventId;
    }
    if (this.orderId) {
      payload.orderId = this.orderId;
    }

    return payload;
  }
}

function normalizePublicMessage(message: string): string {
  if (typeof message !== 'string' || !message.trim()) {
    return DEFAULT_PUBLIC_MESSAGE;
  }
  return message.trim();
}

function normalizeOptionalIdentifier(value?: string): string | undefined {
  if (typeof value !== 'string' || !value.trim()) {
    return undefined;
  }
  return value.trim();
}

function describeCause(cause: unknown): string | undefined {
  if (cause === undefined || cause === null) {
    return undefined;
  }
  if (cause instanceof Error) {
    return cause.message;
  }
  if (typeof cause === 'string') {
    return cause;
  }
  return 'Fallo de infraestructura no identificado.';
}