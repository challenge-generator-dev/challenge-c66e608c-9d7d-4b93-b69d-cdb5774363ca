export interface KafkaMessageMetadataInput {
  topic: string;
  partition: number;
  offset: string | number;
  key?: string | Uint8Array | null;
  timestamp?: string | number | Date | null;
}

export interface KafkaRawMessageMetadataInput {
  offset: string | number;
  key?: string | Uint8Array | null;
  timestamp?: string | number | Date | null;
}

function normalizeTopic(value: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new RangeError('El topic de Kafka debe ser una cadena no vacía.');
  }
  return value.trim();
}

function normalizePartition(value: number): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError('La partición de Kafka debe ser un entero no negativo.');
  }
  return value;
}

function normalizeOffset(value: string | number): string {
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new RangeError('El offset numérico de Kafka no es válido.');
    }
    return String(value);
  }

  const normalized = value.trim();
  if (!/^\d+$/.test(normalized)) {
    throw new RangeError('El offset de Kafka debe ser una secuencia decimal.');
  }
  return normalized;
}

function normalizeKey(value: string | Uint8Array | null | undefined): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === 'string') {
    return value;
  }
  if (value instanceof Uint8Array) {
    return Buffer.from(value).toString('utf8');
  }
  throw new TypeError('La clave del mensaje Kafka debe ser texto, bytes o null.');
}

function normalizeTimestamp(
  value: string | number | Date | null | undefined,
): Date {
  if (value === null || value === undefined) {
    return new Date(0);
  }
  if (value instanceof Date) {
    if (!Number.isFinite(value.getTime())) {
      throw new RangeError('El timestamp del mensaje Kafka es inválido.');
    }
    return new Date(value.getTime());
  }
  if (typeof value === 'number') {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) {
      throw new RangeError('El timestamp del mensaje Kafka es inválido.');
    }
    return date;
  }

  const trimmed = value.trim();
  const parsed = /^\d+$/.test(trimmed)
    ? new Date(Number(trimmed))
    : new Date(trimmed);

  if (!Number.isFinite(parsed.getTime())) {
    throw new RangeError('El timestamp del mensaje Kafka es inválido.');
  }
  return parsed;
}

export class KafkaMessageMetadata {
  readonly topic: string;
  readonly partition: number;
  readonly offset: string;
  readonly key: string | null;
  readonly timestamp: Date;

  constructor(input: KafkaMessageMetadataInput);
  constructor(
    topic: string,
    partition: number,
    offset: string | number,
    key?: string | Uint8Array | null,
    timestamp?: string | number | Date | null,
  );
  constructor(
    inputOrTopic: KafkaMessageMetadataInput | string,
    partition?: number,
    offset?: string | number,
    key?: string | Uint8Array | null,
    timestamp?: string | number | Date | null,
  ) {
    const input: KafkaMessageMetadataInput =
      typeof inputOrTopic === 'string'
        ? {
            topic: inputOrTopic,
            partition: partition ?? -1,
            offset: offset ?? '',
            key,
            timestamp,
          }
        : inputOrTopic;

    this.topic = normalizeTopic(input.topic);
    this.partition = normalizePartition(input.partition);
    this.offset = normalizeOffset(input.offset);
    this.key = normalizeKey(input.key);
    this.timestamp = normalizeTimestamp(input.timestamp);
    Object.freeze(this);
  }

  static fromKafkaMessage(
    topic: string,
    partition: number,
    message: KafkaRawMessageMetadataInput,
  ): KafkaMessageMetadata {
    return new KafkaMessageMetadata({
      topic,
      partition,
      offset: message.offset,
      key: message.key,
      timestamp: message.timestamp,
    });
  }

  get messageKey(): string | null {
    return this.key;
  }

  get timestampInMillis(): number {
    return this.timestamp.getTime();
  }

  get timestampIso(): string {
    return this.timestamp.toISOString();
  }

  samePosition(other: KafkaMessageMetadata): boolean {
    return (
      this.topic === other.topic &&
      this.partition === other.partition &&
      this.offset === other.offset
    );
  }

  toJSON(): {
    topic: string;
    partition: number;
    offset: string;
    key: string | null;
    timestamp: string;
  } {
    return {
      topic: this.topic,
      partition: this.partition,
      offset: this.offset,
      key: this.key,
      timestamp: this.timestampIso,
    };
  }
}