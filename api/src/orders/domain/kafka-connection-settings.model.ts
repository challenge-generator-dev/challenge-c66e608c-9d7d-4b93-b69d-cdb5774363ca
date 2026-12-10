export interface KafkaConnectionSettingsInput {
  brokers?: string | readonly string[];
  clientId?: string;
  groupId?: string;
  topic?: string;
  connectionTimeoutMs?: number;
  requestTimeoutMs?: number;
  retryAttempts?: number;
  retryInitialDelayMs?: number;
  retryMaxDelayMs?: number;
}

export interface KafkaClientConnectionOptions {
  clientId: string;
  brokers: string[];
  connectionTimeout: number;
  requestTimeout: number;
  retry: {
    retries: number;
    initialRetryTime: number;
    maxRetryTime: number;
  };
}

export interface KafkaConsumerConnectionOptions {
  groupId: string;
  sessionTimeout: number;
  heartbeatInterval: number;
  allowAutoTopicCreation: boolean;
}

const DEFAULT_BROKERS = 'localhost:9092';
const DEFAULT_CLIENT_ID = 'orders-events-server';
const DEFAULT_GROUP_ID = 'orders-events-projection';
const DEFAULT_TOPIC = 'order-status-events';
const DEFAULT_CONNECTION_TIMEOUT_MS = 10_000;
const DEFAULT_REQUEST_TIMEOUT_MS = 30_000;
const DEFAULT_RETRY_ATTEMPTS = 8;
const DEFAULT_RETRY_INITIAL_DELAY_MS = 300;
const DEFAULT_RETRY_MAX_DELAY_MS = 30_000;

function normalizeRequiredText(
  value: string | undefined,
  fallback: string,
  fieldName: string,
): string {
  if (value === undefined || value.trim() === '') {
    return fallback;
  }

  const normalized = value.trim();
  if (normalized.length > 200) {
    throw new RangeError(`${fieldName} supera la longitud máxima permitida.`);
  }
  return normalized;
}

function normalizeInteger(
  value: number | undefined,
  fallback: number,
  fieldName: string,
  minimum: number,
): number {
  const resolved = value ?? fallback;
  if (!Number.isSafeInteger(resolved) || resolved < minimum) {
    throw new RangeError(
      `${fieldName} debe ser un entero mayor o igual que ${minimum}.`,
    );
  }
  return resolved;
}

function readEnvironmentInteger(
  environment: NodeJS.ProcessEnv,
  key: string,
  fallback: number,
  minimum: number,
): number {
  const raw = environment[key];
  if (raw === undefined || raw.trim() === '') {
    return fallback;
  }
  if (!/^\d+$/.test(raw.trim())) {
    throw new RangeError(`${key} debe contener un número entero.`);
  }
  return normalizeInteger(Number(raw), fallback, key, minimum);
}

function normalizeBrokers(
  brokers: string | readonly string[] | undefined,
): readonly string[] {
  const source = brokers ?? DEFAULT_BROKERS;
  const candidates = typeof source === 'string' ? source.split(',') : source;
  const normalized = candidates
    .map((broker) => broker.trim())
    .filter((broker) => broker.length > 0);

  if (normalized.length === 0) {
    throw new RangeError('Debe configurarse al menos un broker de Kafka.');
  }

  for (const broker of normalized) {
    if (/\s/.test(broker) || !broker.includes(':')) {
      throw new RangeError(
        `El broker "${broker}" debe tener formato host:puerto, sin espacios.`,
      );
    }
  }

  return Object.freeze([...new Set(normalized)]);
}

export class KafkaConnectionSettings {
  readonly brokers: readonly string[];
  readonly clientId: string;
  readonly groupId: string;
  readonly topic: string;
  readonly connectionTimeoutMs: number;
  readonly requestTimeoutMs: number;
  readonly retryAttempts: number;
  readonly retryInitialDelayMs: number;
  readonly retryMaxDelayMs: number;

  constructor(input: KafkaConnectionSettingsInput = {}) {
    this.brokers = normalizeBrokers(input.brokers);
    this.clientId = normalizeRequiredText(
      input.clientId,
      DEFAULT_CLIENT_ID,
      'clientId',
    );
    this.groupId = normalizeRequiredText(
      input.groupId,
      DEFAULT_GROUP_ID,
      'groupId',
    );
    this.topic = normalizeRequiredText(input.topic, DEFAULT_TOPIC, 'topic');
    this.connectionTimeoutMs = normalizeInteger(
      input.connectionTimeoutMs,
      DEFAULT_CONNECTION_TIMEOUT_MS,
      'connectionTimeoutMs',
      1,
    );
    this.requestTimeoutMs = normalizeInteger(
      input.requestTimeoutMs,
      DEFAULT_REQUEST_TIMEOUT_MS,
      'requestTimeoutMs',
      1,
    );
    this.retryAttempts = normalizeInteger(
      input.retryAttempts,
      DEFAULT_RETRY_ATTEMPTS,
      'retryAttempts',
      0,
    );
    this.retryInitialDelayMs = normalizeInteger(
      input.retryInitialDelayMs,
      DEFAULT_RETRY_INITIAL_DELAY_MS,
      'retryInitialDelayMs',
      1,
    );
    this.retryMaxDelayMs = normalizeInteger(
      input.retryMaxDelayMs,
      DEFAULT_RETRY_MAX_DELAY_MS,
      'retryMaxDelayMs',
      1,
    );

    if (this.retryMaxDelayMs < this.retryInitialDelayMs) {
      throw new RangeError(
        'retryMaxDelayMs no puede ser menor que retryInitialDelayMs.',
      );
    }

    Object.freeze(this);
  }

  static fromEnv(
    environment: NodeJS.ProcessEnv = process.env,
  ): KafkaConnectionSettings {
    return new KafkaConnectionSettings({
      brokers: environment.KAFKA_BROKERS,
      clientId: environment.KAFKA_CLIENT_ID,
      groupId: environment.KAFKA_GROUP_ID,
      topic: environment.KAFKA_TOPIC,
      connectionTimeoutMs: readEnvironmentInteger(
        environment,
        'KAFKA_CONNECTION_TIMEOUT_MS',
        DEFAULT_CONNECTION_TIMEOUT_MS,
        1,
      ),
      requestTimeoutMs: readEnvironmentInteger(
        environment,
        'KAFKA_REQUEST_TIMEOUT_MS',
        DEFAULT_REQUEST_TIMEOUT_MS,
        1,
      ),
      retryAttempts: readEnvironmentInteger(
        environment,
        'KAFKA_RETRY_ATTEMPTS',
        DEFAULT_RETRY_ATTEMPTS,
        0,
      ),
      retryInitialDelayMs: readEnvironmentInteger(
        environment,
        'KAFKA_RETRY_INITIAL_DELAY_MS',
        DEFAULT_RETRY_INITIAL_DELAY_MS,
        1,
      ),
      retryMaxDelayMs: readEnvironmentInteger(
        environment,
        'KAFKA_RETRY_MAX_DELAY_MS',
        DEFAULT_RETRY_MAX_DELAY_MS,
        1,
      ),
    });
  }

  static fromEnvironment(
    environment: NodeJS.ProcessEnv = process.env,
  ): KafkaConnectionSettings {
    return KafkaConnectionSettings.fromEnv(environment);
  }

  toClientOptions(): KafkaClientConnectionOptions {
    return {
      clientId: this.clientId,
      brokers: [...this.brokers],
      connectionTimeout: this.connectionTimeoutMs,
      requestTimeout: this.requestTimeoutMs,
      retry: {
        retries: this.retryAttempts,
        initialRetryTime: this.retryInitialDelayMs,
        maxRetryTime: this.retryMaxDelayMs,
      },
    };
  }

  toConsumerOptions(): KafkaConsumerConnectionOptions {
    return {
      groupId: this.groupId,
      sessionTimeout: 30_000,
      heartbeatInterval: 3_000,
      allowAutoTopicCreation: false,
    };
  }

  withGroupId(groupId: string): KafkaConnectionSettings {
    return new KafkaConnectionSettings({
      brokers: this.brokers,
      clientId: this.clientId,
      groupId,
      topic: this.topic,
      connectionTimeoutMs: this.connectionTimeoutMs,
      requestTimeoutMs: this.requestTimeoutMs,
      retryAttempts: this.retryAttempts,
      retryInitialDelayMs: this.retryInitialDelayMs,
      retryMaxDelayMs: this.retryMaxDelayMs,
    });
  }

  toJSON(): {
    brokers: readonly string[];
    clientId: string;
    groupId: string;
    topic: string;
    connectionTimeoutMs: number;
    requestTimeoutMs: number;
    retryAttempts: number;
    retryInitialDelayMs: number;
    retryMaxDelayMs: number;
  } {
    return {
      brokers: this.brokers,
      clientId: this.clientId,
      groupId: this.groupId,
      topic: this.topic,
      connectionTimeoutMs: this.connectionTimeoutMs,
      requestTimeoutMs: this.requestTimeoutMs,
      retryAttempts: this.retryAttempts,
      retryInitialDelayMs: this.retryInitialDelayMs,
      retryMaxDelayMs: this.retryMaxDelayMs,
    };
  }
}