# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/orders/application/order-event-publisher.service.ts` — La pieza p1 (validación y construcción de eventos de dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/kafka/kafka-event-producer.adapter.ts` — La pieza p2 (publicación confiable de mensajes en Kafka, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/kafka/kafka-order-event-consumer.adapter.ts` — La pieza p3 (consumo, deserialización y entrega de mensajes Kafka, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/application/order-event-projection.service.ts` — La pieza p4 (proyección idempotente y ordenada de eventos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/presentation/http/order-events.controller.ts` — La pieza p5 (exposición HTTP y transmisión SSE de eventos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/orders/infrastructure/kafka/kafkajs-producer.client.ts` — absorbida: fuga de la pieza p2
- `api/src/orders/infrastructure/kafka/kafkajs-consumer.client.ts` — absorbida: fuga de la pieza p2
- `client/src/app/orders/application/order-events.service.ts` — La pieza p6 (sincronización de instantánea y flujo en vivo en Angular, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/app/orders/presentation/order-board/order-board.component.ts` — La pieza p7 (renderizado reactivo del estado de órdenes, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/app/orders/infrastructure/browser-order-events.gateway.ts` — La pieza p8 (integración del cliente Angular con HTTP y SSE, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | Apache Kafka |
| `client` | `client/` | chapter, support | client | Angular | Angular |
| `infra-local` | (raiz) | support | infra | Compose local | Apache Kafka |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
3. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /orders/events`
  - `GET /orders`
  - `GET /orders/events`
- `client` expone http (api: http://localhost:3000):
  - `GET /orders`
  - `GET /orders/events`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología Angular, Advanced L2

### Brecha de conocimiento
Publicar y consumir eventos en un topic Kafka y mostrarlos en tiempo real

### Misión / candidato
Mostrar en vivo el estado de las ordenes

### Reto
- Tema: Consumo de eventos en tiempo real con Kafka
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de servidor para publicar y consumir eventos de Kafka
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial del servidor — objetivo: Configurar el servidor para conectarse a Kafka y publicar eventos. — entregable (NO resolver): Servidor configurado para conectarse a Kafka y publicar eventos.
- Fase 2: Consumo de eventos desde Kafka — objetivo: Implementar la funcionalidad para consumir eventos desde Kafka y procesarlos en el servidor. — entregable (NO resolver): Servidor capaz de consumir eventos desde Kafka y procesarlos.
- Fase 3: Exposición de eventos al cliente — objetivo: Exponer los eventos procesados al cliente para que sean mostrados en la interfaz de usuario. — entregable (NO resolver): API en el servidor para exponer los eventos procesados.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "@types/supertest": "7.2.1",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "express": "5.3.0",
    "kafkajs": "2.2.4",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/orders/domain/order-status.catalog.ts ===
export const ORDER_STATUS_VALUES = [
  'CREATED',
  'PENDING',
  'PENDING_PAYMENT',
  'CONFIRMED',
  'PAID',
  'PROCESSING',
  'PREPARING',
  'IN_PROGRESS',
  'READY',
  'READY_FOR_PICKUP',
  'SHIPPED',
  'IN_TRANSIT',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'COMPLETED',
  'CANCELLED',
  'REFUNDED',
  'FAILED',
] as const;

export type OrderStatus = (typeof ORDER_STATUS_VALUES)[number];

const ORDER_STATUS_ALIASES: Readonly<Record<string, OrderStatus>> = {
  CANCELED: 'CANCELLED',
  COMPLETE: 'COMPLETED',
  DISPATCHED: 'SHIPPED',
  INPROGRESS: 'IN_PROGRESS',
  ON_HOLD: 'PENDING',
  PAYMENT_CONFIRMED: 'PAID',
  READY_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
};

const TERMINAL_STATUSES: readonly OrderStatus[] = [
  'DELIVERED',
  'COMPLETED',
  'CANCELLED',
  'REFUNDED',
  'FAILED',
];

const ALLOWED_TRANSITIONS: Readonly<
  Partial<Record<OrderStatus, readonly OrderStatus[]>>
> = {
  CREATED: ['PENDING', 'PENDING_PAYMENT', 'CONFIRMED', 'CANCELLED', 'FAILED'],
  PENDING: ['PENDING_PAYMENT', 'CONFIRMED', 'PAID', 'CANCELLED', 'FAILED'],
  PENDING_PAYMENT: ['PAID', 'CONFIRMED', 'CANCELLED', 'FAILED'],
  CONFIRMED: ['PAID', 'PREPARING', 'PROCESSING', 'CANCELLED'],
  PAID: ['PREPARING', 'PROCESSING', 'CANCELLED', 'REFUNDED'],
  PROCESSING: ['PREPARING', 'IN_PROGRESS', 'READY', 'SHIPPED', 'CANCELLED'],
  PREPARING: ['IN_PROGRESS', 'READY', 'READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  IN_PROGRESS: ['READY', 'READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  READY: ['READY_FOR_PICKUP', 'SHIPPED', 'CANCELLED'],
  READY_FOR_PICKUP: ['SHIPPED', 'IN_TRANSIT', 'CANCELLED'],
  SHIPPED: ['IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED'],
  IN_TRANSIT: ['OUT_FOR_DELIVERY', 'DELIVERED', 'FAILED'],
  OUT_FOR_DELIVERY: ['DELIVERED', 'FAILED'],
  DELIVERED: ['COMPLETED', 'REFUNDED'],
  COMPLETED: ['REFUNDED'],
  CANCELLED: ['REFUNDED'],
  FAILED: ['PENDING', 'CANCELLED'],
};

function normalizeStatusKey(value: string): string {
  return value
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, '_')
    .replace(/_+/g, '_');
}

export function normalizeOrderStatus(value: string): OrderStatus {
  if (typeof value !== 'string') {
    throw new TypeError('El estado de la orden debe ser una cadena.');
  }

  const key = normalizeStatusKey(value);
  if (!key) {
    throw new RangeError('El estado de la orden no puede estar vacío.');
  }

  const directMatch = ORDER_STATUS_VALUES.find((status) => status === key);
  if (directMatch) {
    return directMatch;
  }

  const aliasMatch = ORDER_STATUS_ALIASES[key];
  if (aliasMatch) {
    return aliasMatch;
  }

  throw new RangeError(
    `Estado de orden no soportado: "${value}". Estados válidos: ${ORDER_STATUS_VALUES.join(', ')}.`,
  );
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    normalizeOrderStatus(value);
    return true;
  } catch {
    return false;
  }
}

export function isTerminalOrderStatus(value: string): boolean {
  const normalized = normalizeOrderStatus(value);
  return TERMINAL_STATUSES.includes(normalized);
}

export function canTransitionOrderStatus(
  currentStatus: string,
  nextStatus: string,
): boolean {
  const current = normalizeOrderStatus(currentStatus);
  const next = normalizeOrderStatus(nextStatus);

  if (current === next) {
    return true;
  }

  return (ALLOWED_TRANSITIONS[current] ?? []).includes(next);
}

// === ARCHIVO: api/src/orders/domain/publish-order-status.command.ts ===
import { Transform } from 'class-transformer';
import {
  IsIn,
  IsISO8601,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  ORDER_STATUS_VALUES,
  normalizeOrderStatus,
} from './order-status.catalog';
import { OrderStatusEvent } from './order-status-event.model';

export interface PublishOrderStatusCommandInput {
  eventId: string;
  orderId: string;
  status: string;
  occurredAt: string;
}

function trimValue(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

function normalizeStatusForValidation(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  try {
    return normalizeOrderStatus(value);
  } catch {
    return value;
  }
}

export class PublishOrderStatusCommand {
  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  eventId: string;

  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  orderId: string;

  @Transform(({ value }) => normalizeStatusForValidation(value))
  @IsString()
  @IsIn([...ORDER_STATUS_VALUES], {
    message: `status debe ser uno de: ${ORDER_STATUS_VALUES.join(', ')}`,
  })
  status: string;

  @Transform(({ value }) => trimValue(value))
  @IsString()
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(/(?:Z|[+-]\d{2}:\d{2})$/, {
    message: 'occurredAt debe incluir zona horaria ISO-8601.',
  })
  occurredAt: string;

  constructor(input?: PublishOrderStatusCommandInput) {
    this.eventId = input?.eventId ?? '';
    this.orderId = input?.orderId ?? '';
    this.status = input?.status ?? '';
    this.occurredAt = input?.occurredAt ?? '';
  }

  static from(input: PublishOrderStatusCommandInput): PublishOrderStatusCommand {
    return new PublishOrderStatusCommand({
      eventId: input.eventId,
      orderId: input.orderId,
      status: input.status,
      occurredAt: input.occurredAt,
    });
  }

  toEvent(): OrderStatusEvent {
    return new OrderStatusEvent({
      eventId: this.eventId,
      orderId: this.orderId,
      status: this.status,
      occurredAt: this.occurredAt,
    });
  }

  toJSON(): PublishOrderStatusCommandInput {
    return {
      eventId: this.eventId.trim(),
      orderId: this.orderId.trim(),
      status: normalizeOrderStatus(this.status),
      occurredAt: new Date(this.occurredAt).toISOString(),
    };
  }
}

// === ARCHIVO: api/src/orders/domain/order-status-event.model.ts ===
import {
  OrderStatus,
  normalizeOrderStatus,
} from './order-status.catalog';

export interface OrderStatusEventInput {
  eventId: string;
  orderId: string;
  status: string;
  occurredAt: string | Date;
}

export interface SerializedOrderEventMessage {
  key: string;
  value: string;
  timestamp: string;
  headers: Readonly<Record<string, string>>;
}

const ISO_8601_PATTERN =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/;

function normalizeIdentifier(value: string, fieldName: string): string {
  if (typeof value !== 'string') {
    throw new TypeError(`${fieldName} debe ser una cadena.`);
  }

  const normalized = value.trim();
  if (!normalized) {
    throw new RangeError(`${fieldName} no puede estar vacío.`);
  }
  if (normalized.length > 160) {
    throw new RangeError(`${fieldName} supera la longitud máxima de 160 caracteres.`);
  }

  return normalized;
}

function normalizeOccurredAt(value: string | Date): string {
  if (value instanceof Date) {
    if (!Number.isFinite(value.getTime())) {
      throw new RangeError('occurredAt contiene una fecha inválida.');
    }
    return value.toISOString();
  }

  if (typeof value !== 'string' || !ISO_8601_PATTERN.test(value.trim())) {
    throw new RangeError(
      'occurredAt debe tener formato ISO-8601 con zona horaria, por ejemplo 2026-01-15T10:30:00.000Z.',
    );
  }

  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) {
    throw new RangeError('occurredAt contiene una fecha inválida.');
  }

  return parsed.toISOString();
}

function readRequiredString(
  source: Record<string, unknown>,
  fieldName: string,
): string {
  const value = source[fieldName];
  if (typeof value !== 'string') {
    throw new TypeError(`El campo ${fieldName} debe ser una cadena.`);
  }
  return value;
}

export class OrderStatusEvent {
  readonly eventId: string;
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly occurredAt: string;

  constructor(input: OrderStatusEventInput);
  constructor(
    eventId: string,
    orderId: string,
    status: string,
    occurredAt: string | Date,
  );
  constructor(
    inputOrEventId: OrderStatusEventInput | string,
    orderId?: string,
    status?: string,
    occurredAt?: string | Date,
  ) {
    const input: OrderStatusEventInput =
      typeof inputOrEventId === 'string'
        ? {
            eventId: inputOrEventId,
            orderId: orderId ?? '',
            status: status ?? '',
            occurredAt: occurredAt ?? '',
          }
        : inputOrEventId;

    this.eventId = normalizeIdentifier(input.eventId, 'eventId');
    this.orderId = normalizeIdentifier(input.orderId, 'orderId');
    this.status = normalizeOrderStatus(input.status);
    this.occurredAt = normalizeOccurredAt(input.occurredAt);
    Object.freeze(this);
  }

  static from(input: OrderStatusEventInput): OrderStatusEvent {
    return new OrderStatusEvent(input);
  }

  static fromJSON(payload: string | Uint8Array): OrderStatusEvent {
    const serialized =
      typeof payload === 'string' ? payload : Buffer.from(payload).toString('utf8');

    let parsed: unknown;
    try {
      parsed = JSON.parse(serialized);
    } catch {
      throw new TypeError('El mensaje del evento no contiene JSON válido.');
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new TypeError('El evento serializado debe ser un objeto JSON.');
    }

    const source = parsed as Record<string, unknown>;
    return new OrderStatusEvent({
      eventId: readRequiredString(source, 'eventId'),
      orderId: readRequiredString(source, 'orderId'),
      status: readRequiredString(source, 'status'),
      occurredAt: readRequiredString(source, 'occurredAt'),
    });
  }

  static fromSerializedMessage(payload: string | Uint8Array): OrderStatusEvent {
    return OrderStatusEvent.fromJSON(payload);
  }

  get partitionKey(): string {
    return this.orderId;
  }

  hasSameIdentity(other: OrderStatusEvent): boolean {
    return this.eventId === other.eventId;
  }

  toKafkaMessage(): SerializedOrderEventMessage {
    return {
      key: this.orderId,
      value: JSON.stringify(this.toJSON()),
      timestamp: String(Date.parse(this.occurredAt)),
      headers: {
        eventType: 'order.status.changed',
        eventId: this.eventId,
      },
    };
  }

  toJSON(): {
    eventId: string;
    orderId: string;
    status: OrderStatus;
    occurredAt: string;
  } {
    return {
      eventId: this.eventId,
      orderId: this.orderId,
      status: this.status,
      occurredAt: this.occurredAt,
    };
  }
}

// === ARCHIVO: api/src/orders/domain/order-projection.model.ts ===
import {
  OrderStatus,
  isTerminalOrderStatus,
  normalizeOrderStatus,
} from './order-status.catalog';
import { OrderStatusEvent } from './order-status-event.model';

export interface OrderProjectionState {
  orderId: string;
  status: string;
  lastEventId: string;
  lastOccurredAt: string;
  updatedAt: string;
}

function normalizeRequiredText(value: string, fieldName: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new RangeError(`${fieldName} debe ser una cadena no vacía.`);
  }
  return value.trim();
}

function normalizeProjectionDate(
  value: string | Date,
  fieldName: string,
): string {
  const parsed = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(parsed.getTime())) {
    throw new RangeError(`${fieldName} debe contener una fecha válida.`);
  }
  return parsed.toISOString();
}

export class OrderProjection {
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly lastEventId: string;
  readonly lastOccurredAt: string;
  readonly updatedAt: string;

  constructor(state: OrderProjectionState);
  constructor(
    orderId: string,
    status: string,
    lastEventId: string,
    lastOccurredAt: string,
    updatedAt?: string,
  );
  constructor(
    stateOrOrderId: OrderProjectionState | string,
    status?: string,
    lastEventId?: string,
    lastOccurredAt?: string,
    updatedAt?: string,
  ) {
    const state: OrderProjectionState =
      typeof stateOrOrderId === 'string'
        ? {
            orderId: stateOrOrderId,
            status: status ?? '',
            lastEventId: lastEventId ?? '',
            lastOccurredAt: lastOccurredAt ?? '',
            updatedAt: updatedAt ?? lastOccurredAt ?? '',
          }
        : stateOrOrderId;

    this.orderId = normalizeRequiredText(state.orderId, 'orderId');
    this.status = normalizeOrderStatus(state.status);
    this.lastEventId = normalizeRequiredText(state.lastEventId, 'lastEventId');
    this.lastOccurredAt = normalizeProjectionDate(
      state.lastOccurredAt,
      'lastOccurredAt',
    );
    this.updatedAt = normalizeProjectionDate(state.updatedAt, 'updatedAt');
    Object.freeze(this);
  }

  static fromEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    return new OrderProjection({
      orderId: event.orderId,
      status: event.status,
      lastEventId: event.eventId,
      lastOccurredAt: event.occurredAt,
      updatedAt: normalizeProjectionDate(observedAt, 'observedAt'),
    });
  }

  static restore(state: OrderProjectionState): OrderProjection {
    return new OrderProjection(state);
  }

  get terminal(): boolean {
    return isTerminalOrderStatus(this.status);
  }

  shouldApply(event: OrderStatusEvent): boolean {
    if (event.orderId !== this.orderId) {
      throw new RangeError(
        `El evento pertenece a la orden ${event.orderId} y no puede aplicarse a ${this.orderId}.`,
      );
    }

    if (event.eventId === this.lastEventId) {
      return false;
    }

    const incomingTime = Date.parse(event.occurredAt);
    const currentTime = Date.parse(this.lastOccurredAt);

    if (incomingTime > currentTime) {
      return true;
    }
    if (incomingTime < currentTime) {
      return false;
    }

    return event.eventId.localeCompare(this.lastEventId) > 0;
  }

  applyEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    if (!this.shouldApply(event)) {
      return this;
    }

    return OrderProjection.fromEvent(event, observedAt);
  }

  withEvent(
    event: OrderStatusEvent,
    observedAt: string | Date = new Date(),
  ): OrderProjection {
    return this.applyEvent(event, observedAt);
  }

  toSnapshot(): OrderProjectionState {
    return {
      orderId: this.orderId,
      status: this.status,
      lastEventId: this.lastEventId,
      lastOccurredAt: this.lastOccurredAt,
      updatedAt: this.updatedAt,
    };
  }

  toJSON(): OrderProjectionState {
    return this.toSnapshot();
  }
}

// === ARCHIVO: api/src/orders/domain/kafka-message-metadata.model.ts ===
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

// === ARCHIVO: api/src/orders/domain/kafka-connection-settings.model.ts ===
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

// === ARCHIVO: api/src/orders/application/order-event-publisher.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import * as OrderStatusCatalog from '../domain/order-status.catalog';
import { OrderStatusEvent } from '../domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../domain/publish-order-status.command';
import { OrderStatusEventSink } from '../ports/order-status-event-sink.port';

export class OrderEventValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderEventValidationError';
    Object.setPrototypeOf(this, OrderEventValidationError.prototype);
  }
}

@Injectable()
export class OrderEventPublisher {
  constructor(private readonly eventSink: OrderStatusEventSink) {}

  async publish(command: PublishOrderStatusCommand): Promise<void> {
    throw new Error('TODO(reto): publish');
  }

  private validate(command: PublishOrderStatusCommand): void {
    throw new Error('TODO(reto): validate');
  }

  private buildEvent(command: PublishOrderStatusCommand): OrderStatusEvent {
    throw new Error('TODO(reto): buildEvent');
  }
}

// === ARCHIVO: api/src/orders/infrastructure/kafka/kafka-event-producer.adapter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaPublishError } from '../../domain/kafka-publish-error.model';
import {
  OrderStatusEvent,
  SerializedOrderEventMessage,
} from '../../domain/order-status-event.model';
import { KafkaProducerClient } from '../../ports/kafka-producer-client.port';

interface KafkaProducerSendRecord {
  topic: string;
  messages: SerializedOrderEventMessage[];
}

interface KafkaProducerTransport {
  connect(): Promise<void>;
  send(record: KafkaProducerSendRecord): Promise<unknown>;
  disconnect(): Promise<void>;
}

type KafkaPublishErrorConstructor = new (
  message: string,
  options?: { cause?: unknown },
) => KafkaPublishError;

function buildPublishError(message: string, cause: unknown): KafkaPublishError {
  const reason = cause instanceof Error ? cause.message : String(cause);
  const ErrorType = KafkaPublishError as unknown as KafkaPublishErrorConstructor;
  const error = new ErrorType(`${message} Causa: ${reason}`, { cause });

  try {
    Object.defineProperty(error, 'cause', {
      value: cause,
      configurable: true,
      writable: true,
      enumerable: false,
    });
  } catch {
    // El error conserva al menos el mensaje si el runtime no permite redefinir cause.
  }

  return error;
}

@Injectable()
export class KafkaEventProducer {
  private readonly logger = new Logger(KafkaEventProducer.name);
  private connectionPromise: Promise<void> | null = null;

  constructor(
    private readonly client: KafkaProducerClient,
    private readonly settings: KafkaConnectionSettings,
  ) {}

  async publish(event: OrderStatusEvent): Promise<void> {
    throw new Error('TODO(reto): publish');
  }

  private get transport(): KafkaProducerTransport {
    return this.client as unknown as KafkaProducerTransport;
  }

  private async ensureConnected(): Promise<void> {
    throw new Error('TODO(reto): ensureConnected');
  }

  private async openConnection(): Promise<void> {
    throw new Error('TODO(reto): openConnection');
  }

  private serialize(event: OrderStatusEvent): SerializedOrderEventMessage {
    throw new Error('TODO(reto): serialize');
  }
}

// === ARCHIVO: api/src/orders/infrastructure/kafka/kafka-order-event-consumer.adapter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, Logger } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaMessageMetadata } from '../../domain/kafka-message-metadata.model';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { KafkaConsumerClient } from '../../ports/kafka-consumer-client.port';
import { OrderEventHandler } from '../../ports/order-event-handler.port';

interface KafkaConsumerTransport {
  connect(): Promise<void>;
  subscribe(topic: string): Promise<void>;
  run(handler: (payload: unknown) => Promise<void>): Promise<void>;
  disconnect(): Promise<void>;
}

@Injectable()
export class KafkaOrderEventConsumer {
  private readonly logger = new Logger(KafkaOrderEventConsumer.name);
  private running = false;

  constructor(
    private readonly client: KafkaConsumerClient,
    private readonly settings: KafkaConnectionSettings,
    private readonly eventHandler: OrderEventHandler,
  ) {}

  async start(): Promise<void> {
    throw new Error('TODO(reto): start');
  }

  async stop(): Promise<void> {
    throw new Error('TODO(reto): stop');
  }

  async handleMessage(payload: unknown): Promise<void> {
    throw new Error('TODO(reto): handleMessage');
  }

  deserialize(payload: unknown): OrderStatusEvent {
    throw new Error('TODO(reto): deserialize');
  }

  private get transport(): KafkaConsumerTransport {
    return this.client as unknown as KafkaConsumerTransport;
  }

  private extractValue(payload: unknown): string {
    throw new Error('TODO(reto): extractValue');
  }

  private unwrapMessage(
    source: Record<string, unknown>,
  ): Record<string, unknown> {
    throw new Error('TODO(reto): unwrapMessage');
  }

  private readEnvelopeField(
    envelope: Record<string, unknown>,
    field: string,
  ): string {
    throw new Error('TODO(reto): readEnvelopeField');
  }

  private buildMetadata(payload: unknown): KafkaMessageMetadata {
    throw new Error('TODO(reto): buildMetadata');
  }
}

// === ARCHIVO: api/src/orders/application/order-event-projection.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';
import { OrderProjection } from '../domain/order-projection.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';
import { OrderEventHandler } from '../ports/order-event-handler.port';
import { OrderEventsQuery } from '../ports/order-events-query.port';

@Injectable()
export class OrderEventProjectionService
  implements OrderEventHandler, OrderEventsQuery
{
  private readonly projections = new Map<string, OrderProjection>();
  private readonly appliedEventIds = new Set<string>();
  private readonly listeners = new Set<(event: OrderStatusEvent) => void>();

  async handle(
    event: OrderStatusEvent,
    metadata: KafkaMessageMetadata,
  ): Promise<void> {
    throw new Error('TODO(reto): handle');
  }

  async snapshot(): Promise<OrderProjection[]> {
    throw new Error('TODO(reto): snapshot');
  }

  subscribe(listener: (event: OrderStatusEvent) => void): () => void {
    throw new Error('TODO(reto): subscribe');
  }

  private isDuplicate(event: OrderStatusEvent): boolean {
    throw new Error('TODO(reto): isDuplicate');
  }

  private isStale(event: OrderStatusEvent): boolean {
    throw new Error('TODO(reto): isStale');
  }

  private notifyListeners(event: OrderStatusEvent): void {
    throw new Error('TODO(reto): notifyListeners');
  }
}

// === ARCHIVO: api/src/orders/presentation/http/order-events.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { OrderProjection } from '../../domain/order-projection.model';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { OrderEventsQuery } from '../../ports/order-events-query.port';
import { ExpressSseStream } from '../sse/express-sse-stream';
import { SseStream } from '../sse/sse-stream.model';

interface SseStreamLike {
  setHeader?: (name: string, value: string) => void;
  header?: (name: string, value: string) => void;
  writeHead?: (
    statusCode: number,
    headers: Record<string, string>,
  ) => void;
  write?: (chunk: string) => void;
  send?: (chunk: string) => void;
  end?: () => void;
  close?: () => void;
  onClose?: (listener: () => void) => void;
  addCloseListener?: (listener: () => void) => void;
  on?: (event: string, listener: () => void) => void;
}

@Controller()
export class OrderEventsController {
  constructor(private readonly orderEventsQuery: OrderEventsQuery) {}

  @Get('orders')
  @HttpCode(HttpStatus.OK)
  async getSnapshot(): Promise<OrderProjection[]> {
    throw new Error('TODO(reto): Get');
  }

  @Get('orders/events')
  openEventStream(@Res() response: Response): void {
    throw new Error('TODO(reto): Get');
  }

  streamEvents(stream: SseStream): () => void {
    throw new Error('TODO(reto): streamEvents');
  }

  private createSseStream(response: Response): SseStream {
    throw new Error('TODO(reto): createSseStream');
  }

  private applySseHeaders(stream: SseStreamLike): void {
    throw new Error('TODO(reto): applySseHeaders');
  }

  private writeEvent(
    stream: SseStreamLike,
    event: OrderStatusEvent,
  ): void {
    throw new Error('TODO(reto): writeEvent');
  }

  private writeChunk(stream: SseStreamLike, chunk: string): void {
    throw new Error('TODO(reto): writeChunk');
  }

  private registerCloseHandler(
    stream: SseStreamLike,
    listener: () => void,
  ): void {
    throw new Error('TODO(reto): registerCloseHandler');
  }
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import 'reflect-metadata';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { KafkaConnectionSettings } from '../orders/domain/kafka-connection-settings.model';
import { KafkaPublishError } from '../orders/domain/kafka-publish-error.model';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../orders/domain/publish-order-status.command';
import {
  OrderEventPublisher,
  OrderEventValidationError,
} from '../orders/application/order-event-publisher.service';
import { KafkaEventProducer } from '../orders/infrastructure/kafka/kafka-event-producer.adapter';
import { KafkaProducerClient } from '../orders/ports/kafka-producer-client.port';
import { OrderStatusEventSink } from '../orders/ports/order-status-event-sink.port';

const OCCURRED_AT = '2026-01-15T10:30:00.000Z';
const VALID_STATUS: string = ORDER_STATUS_VALUES[0];

describe('OrderEventPublisher', () => {
  function buildPublisher() {
    const publish = jest
      .fn<Promise<void>, [OrderStatusEvent]>()
      .mockResolvedValue(undefined);
    const sink = { publish } as unknown as OrderStatusEventSink;
    return { publisher: new OrderEventPublisher(sink), publish };
  }

  it('publica un evento de estado válido', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-1',
      orderId: 'order-1',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });

    await publisher.publish(command);

    expect(publish).toHaveBeenCalledTimes(1);
    const event = publish.mock.calls[0][0];
    expect(event).toBeInstanceOf(OrderStatusEvent);
    expect(event.eventId).toBe('evt-1');
    expect(event.orderId).toBe('order-1');
    expect(event.status).toBe(VALID_STATUS);
    expect(event.occurredAt).toBe(new Date(OCCURRED_AT).toISOString());
  });

  it('rechaza un evento sin orderId', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-2',
      orderId: '   ',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });

    const error = await publisher
      .publish(command)
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(OrderEventValidationError);
    expect((error as Error).message).toMatch(/orderId/);
    expect(publish).not.toHaveBeenCalled();
  });

  it('rechaza un estado no admitido', async () => {
    const { publisher, publish } = buildPublisher();
    const command = PublishOrderStatusCommand.from({
      eventId: 'evt-3',
      orderId: 'order-3',
      status: 'ESTADO_FUERA_DEL_CATALOGO',
      occurredAt: OCCURRED_AT,
    });

    const error = await publisher
      .publish(command)
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(OrderEventValidationError);
    expect((error as Error).message).toMatch(/estado/i);
    expect(publish).not.toHaveBeenCalled();
  });
});

describe('KafkaEventProducer', () => {
  interface ProducerRecord {
    topic: string;
    messages: Array<{
      key: string;
      value: string;
      timestamp?: string;
      headers?: Record<string, string>;
    }>;
  }

  interface ProducerClientDouble {
    connect: jest.Mock<Promise<void>, []>;
    send: jest.Mock<Promise<void>, [ProducerRecord]>;
    disconnect: jest.Mock<Promise<void>, []>;
  }

  function buildSettings(): KafkaConnectionSettings {
    return new KafkaConnectionSettings({
      brokers: ['localhost:9092'],
      clientId: 'orders-api-test',
      groupId: 'orders-api-test-group',
      topic: 'orders.events',
    });
  }

  function buildEvent(): OrderStatusEvent {
    return new OrderStatusEvent({
      eventId: 'evt-100',
      orderId: 'order-100',
      status: VALID_STATUS,
      occurredAt: OCCURRED_AT,
    });
  }

  function buildProducer(client: ProducerClientDouble): KafkaEventProducer {
    return new KafkaEventProducer(
      client as unknown as KafkaProducerClient,
      buildSettings(),
    );
  }

  it('envía el evento con clave de orden al topic configurado', async () => {
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
      send: jest
        .fn<Promise<void>, [ProducerRecord]>()
        .mockResolvedValue(undefined),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    await producer.publish(buildEvent());

    expect(client.connect).toHaveBeenCalledTimes(1);
    expect(client.send).toHaveBeenCalledTimes(1);

    const record = client.send.mock.calls[0][0];
    expect(record.topic).toBe('orders.events');
    expect(record.messages).toHaveLength(1);
    expect(record.messages[0].key).toBe('order-100');
    expect(JSON.parse(record.messages[0].value)).toEqual({
      eventId: 'evt-100',
      orderId: 'order-100',
      status: VALID_STATUS,
      occurredAt: new Date(OCCURRED_AT).toISOString(),
    });
  });

  it('traduce un fallo de conexión', async () => {
    const failure = new Error('No hay broker disponible');
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockRejectedValue(failure),
      send: jest.fn<Promise<void>, [ProducerRecord]>(),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    const error = await producer
      .publish(buildEvent())
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(KafkaPublishError);
    expect((error as { cause?: unknown }).cause).toBe(failure);
    expect(client.send).not.toHaveBeenCalled();
  });

  it('traduce un fallo de envío', async () => {
    const failure = new Error('El broker rechazó el mensaje');
    const client: ProducerClientDouble = {
      connect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
      send: jest
        .fn<Promise<void>, [ProducerRecord]>()
        .mockRejectedValue(failure),
      disconnect: jest.fn<Promise<void>, []>().mockResolvedValue(undefined),
    };
    const producer = buildProducer(client);

    const error = await producer
      .publish(buildEvent())
      .then(() => null, (reason) => reason);

    expect(error).toBeInstanceOf(KafkaPublishError);
    expect((error as { cause?: unknown }).cause).toBe(failure);
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { OrderEventProjectionService } from '../orders/application/order-event-projection.service';
import {
  KafkaConnectionSettings,
} from '../orders/domain/kafka-connection-settings.model';
import { KafkaMessageMetadata } from '../orders/domain/kafka-message-metadata.model';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { KafkaOrderEventConsumer } from '../orders/infrastructure/kafka/kafka-order-event-consumer.adapter';
import { OrderEventHandler } from '../orders/ports/order-event-handler.port';
import { KafkaConsumerClient } from '../orders/ports/kafka-consumer-client.port';

const STATUS_VALUES = ORDER_STATUS_VALUES as readonly string[];
const STATUS_A = STATUS_VALUES[0];
const STATUS_B = STATUS_VALUES[1] ?? STATUS_VALUES[0];

interface EventOverrides {
  eventId?: string;
  orderId?: string;
  status?: string;
  occurredAt?: string;
}

interface RecordedDelivery {
  event: OrderStatusEvent;
  metadata: KafkaMessageMetadata;
}

function buildEvent(overrides: EventOverrides = {}): OrderStatusEvent {
  return new OrderStatusEvent({
    eventId: overrides.eventId ?? 'evt-1',
    orderId: overrides.orderId ?? 'order-1',
    status: overrides.status ?? STATUS_A,
    occurredAt: overrides.occurredAt ?? '2026-01-15T10:30:00.000Z',
  });
}

function buildMetadata(offset = '1'): KafkaMessageMetadata {
  return new KafkaMessageMetadata({
    topic: 'orders.events',
    partition: 0,
    offset,
    key: 'order-1',
    timestamp: '2026-01-15T10:30:00.500Z',
  });
}

function createEventHandlerDouble() {
  const deliveries: RecordedDelivery[] = [];
  const handle = jest.fn(
    async (event: OrderStatusEvent, metadata: KafkaMessageMetadata) => {
      deliveries.push({ event, metadata });
    },
  );

  return {
    deliveries,
    handle,
    handler: { handle } as unknown as OrderEventHandler,
  };
}

function buildConsumer(
  handler: OrderEventHandler,
): KafkaOrderEventConsumer {
  const transport = {
    connect: jest.fn(async () => undefined),
    subscribe: jest.fn(async () => undefined),
    run: jest.fn(async () => undefined),
    disconnect: jest.fn(async () => undefined),
  };
  const client = {
    consumer: jest.fn(() => transport),
    createConsumer: jest.fn(() => transport),
    getConsumer: jest.fn(() => transport),
  };
  const settings = new KafkaConnectionSettings({
    brokers: ['localhost:9092'],
    clientId: 'acceptance-f2',
    groupId: 'acceptance-f2-group',
    topic: 'orders.events',
  });

  return new KafkaOrderEventConsumer(
    client as unknown as KafkaConsumerClient,
    settings,
    handler,
  );
}

function buildKafkaPayload(
  event: OrderStatusEvent | null,
  offset: string,
  rawValue?: string,
): Record<string, unknown> {
  const serialized = event?.toKafkaMessage();
  const value = rawValue ?? serialized?.value ?? '';
  const key = serialized?.key ?? 'order-1';
  const timestamp = serialized?.timestamp ?? '1767225600000';
  const headers = serialized?.headers ?? {};

  return {
    topic: 'orders.events',
    partition: 0,
    offset,
    key,
    value,
    timestamp,
    headers,
    eventId: event?.eventId,
    orderId: event?.orderId,
    status: event?.status,
    occurredAt: event?.occurredAt,
    message: {
      key: Buffer.from(key),
      value: Buffer.from(value),
      offset,
      timestamp,
      headers,
    },
  };
}

async function ignoreFailure(action: () => Promise<void>): Promise<void> {
  try {
    await action();
  } catch {
    return;
  }
}

describe('OrderEventProjectionService', () => {
  it('crea la proyección y notifica un evento nuevo', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    const unsubscribe = service.subscribe(listener);
    const event = buildEvent();

    await service.handle(event, buildMetadata());

    const snapshot = await service.snapshot();
    expect(snapshot).toHaveLength(1);
    expect(snapshot[0].orderId).toBe('order-1');
    expect(snapshot[0].status).toBe(STATUS_A);
    expect(snapshot[0].lastOccurredAt).toBe(event.occurredAt);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(event);

    unsubscribe();
  });

  it('mantiene el estado aislado por orden', async () => {
    const service = new OrderEventProjectionService();
    const firstEvent = buildEvent({
      eventId: 'evt-1',
      orderId: 'order-1',
      status: STATUS_A,
      occurredAt: '2026-01-15T10:30:00.000Z',
    });
    const secondEvent = buildEvent({
      eventId: 'evt-2',
      orderId: 'order-2',
      status: STATUS_B,
      occurredAt: '2026-01-15T10:31:00.000Z',
    });

    await service.handle(firstEvent, buildMetadata('1'));
    await service.handle(secondEvent, buildMetadata('2'));

    const snapshot = await service.snapshot();
    expect(snapshot).toHaveLength(2);

    const byOrder = new Map(
      snapshot.map((projection) => [projection.orderId, projection]),
    );
    expect(byOrder.get('order-1')?.lastEventId).toBe('evt-1');
    expect(byOrder.get('order-1')?.status).toBe(STATUS_A);
    expect(byOrder.get('order-2')?.lastEventId).toBe('evt-2');
    expect(byOrder.get('order-2')?.status).toBe(STATUS_B);
  });

  it('ignora un eventId duplicado', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    service.subscribe(listener);
    const event = buildEvent();

    await service.handle(event, buildMetadata('1'));
    const before = (await service.snapshot())[0];
    await service.handle(event, buildMetadata('2'));
    const after = (await service.snapshot())[0];

    expect(listener).toHaveBeenCalledTimes(1);
    expect(after).toBe(before);
    expect(after.lastEventId).toBe(event.eventId);
  });

  it('ignora un evento fuera de orden', async () => {
    const service = new OrderEventProjectionService();
    const listener = jest.fn();
    service.subscribe(listener);
    const newest = buildEvent({
      eventId: 'evt-new',
      status: STATUS_B,
      occurredAt: '2026-01-15T11:00:00.000Z',
    });
    const late = buildEvent({
      eventId: 'evt-old',
      status: STATUS_A,
      occurredAt: '2026-01-15T09:00:00.000Z',
    });

    await service.handle(newest, buildMetadata('1'));
    await service.handle(late, buildMetadata('2'));

    const snapshot = await service.snapshot();
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith(newest);
    expect(snapshot).toHaveLength(1);
    expect(snapshot[0].lastEventId).toBe('evt-new');
    expect(snapshot[0].status).toBe(STATUS_B);
    expect(snapshot[0].lastOccurredAt).toBe(newest.occurredAt);
  });
});

describe('KafkaOrderEventConsumer', () => {
  it('entrega un mensaje válido al manejador', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);
    const event = buildEvent({ eventId: 'evt-kafka-1' });

    await consumer.handleMessage(buildKafkaPayload(event, '7'));

    expect(handlerDouble.handle).toHaveBeenCalledTimes(1);
    expect(handlerDouble.deliveries).toHaveLength(1);

    const delivery = handlerDouble.deliveries[0];
    expect(delivery.event).toBeInstanceOf(OrderStatusEvent);
    expect(delivery.event.eventId).toBe(event.eventId);
    expect(delivery.event.orderId).toBe(event.orderId);
    expect(delivery.event.status).toBe(event.status);
    expect(delivery.metadata).toBeInstanceOf(KafkaMessageMetadata);
    expect(delivery.metadata.topic).toBe('orders.events');
    expect(delivery.metadata.partition).toBe(0);
    expect(delivery.metadata.offset).toBe('7');
  });

  it('descarta JSON malformado sin detener el consumo', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);

    await ignoreFailure(() =>
      consumer.handleMessage(buildKafkaPayload(null, '8', '{not-json')),
    );
    expect(handlerDouble.handle).not.toHaveBeenCalled();

    const validEvent = buildEvent({ eventId: 'evt-kafka-2' });
    await consumer.handleMessage(buildKafkaPayload(validEvent, '9'));

    expect(handlerDouble.handle).toHaveBeenCalledTimes(1);
    expect(handlerDouble.deliveries[0].event.eventId).toBe('evt-kafka-2');
  });

  it('descarta un sobre sin identificadores', async () => {
    const handlerDouble = createEventHandlerDouble();
    const consumer = buildConsumer(handlerDouble.handler);
    const envelopeWithoutIds = JSON.stringify({
      orderId: 'order-1',
      status: STATUS_A,
      occurredAt: '2026-01-15T10:30:00.000Z',
    });

    await ignoreFailure(() =>
      consumer.handleMessage(
        buildKafkaPayload(null, '10', envelopeWithoutIds),
      ),
    );

    expect(handlerDouble.handle).not.toHaveBeenCalled();
    expect(handlerDouble.deliveries).toHaveLength(0);
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import { HttpException, HttpStatus } from '@nestjs/common';
import { OrderProjection } from '../orders/domain/order-projection.model';
import { ORDER_STATUS_VALUES } from '../orders/domain/order-status.catalog';
import { OrderStatusEvent } from '../orders/domain/order-status-event.model';
import { OrderEventsController } from '../orders/presentation/http/order-events.controller';
import { SseStream } from '../orders/presentation/sse/sse-stream.model';
import { OrderEventsQuery } from '../orders/ports/order-events-query.port';

const STATUS_VALUES = ORDER_STATUS_VALUES as readonly string[];
const STATUS_A = STATUS_VALUES[0];
const STATUS_B = STATUS_VALUES[1] ?? STATUS_VALUES[0];

function buildEvent(
  eventId: string,
  orderId: string,
  status: string,
  occurredAt: string,
): OrderStatusEvent {
  return new OrderStatusEvent({ eventId, orderId, status, occurredAt });
}

function buildProjection(event: OrderStatusEvent): OrderProjection {
  return OrderProjection.fromEvent(
    event,
    new Date('2026-01-15T10:35:00.000Z'),
  );
}

function createQueryDouble() {
  let emit: ((event: OrderStatusEvent) => void) | undefined;
  const unsubscribe = jest.fn();
  const query = {
    snapshot: jest.fn(),
    subscribe: jest.fn((listener: (event: OrderStatusEvent) => void) => {
      emit = listener;
      return unsubscribe;
    }),
  };

  return {
    query,
    unsubscribe,
    emit: (event: OrderStatusEvent) => {
      if (!emit) {
        throw new Error('No hay ninguna suscripción SSE activa.');
      }
      emit(event);
    },
  };
}

function createStreamDouble() {
  const headers: Record<string, string> = {};
  const writes: string[] = [];
  const closeListeners: Array<() => void> = [];
  const stream = {
    headers,
    writes,
    setHeader: jest.fn((name: string, value: string) => {
      headers[name] = value;
    }),
    write: jest.fn((chunk: string) => {
      writes.push(chunk);
    }),
    end: jest.fn(),
    close: jest.fn(() => {
      for (const listener of [...closeListeners]) {
        listener();
      }
    }),
    onClose: jest.fn((listener: () => void) => {
      closeListeners.push(listener);
    }),
  };

  return { stream, headers, writes, closeListeners };
}

describe('OrderEventsController', () => {
  it('devuelve la instantánea de órdenes', async () => {
    const queryDouble = createQueryDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    const projections = [
      buildProjection(
        buildEvent(
          'evt-1',
          'order-1',
          STATUS_A,
          '2026-01-15T10:30:00.000Z',
        ),
      ),
      buildProjection(
        buildEvent(
          'evt-2',
          'order-2',
          STATUS_B,
          '2026-01-15T10:31:00.000Z',
        ),
      ),
    ];
    queryDouble.query.snapshot.mockResolvedValue(projections);

    const result = await controller.getSnapshot();

    expect(queryDouble.query.snapshot).toHaveBeenCalledTimes(1);
    expect(result).toEqual(projections);
    expect(result.map((projection) => projection.orderId)).toEqual([
      'order-1',
      'order-2',
    ]);
  });

  it('transmite eventos por SSE y limpia al desconectar', () => {
    const queryDouble = createQueryDouble();
    const streamDouble = createStreamDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    const event = buildEvent(
      'evt-sse-1',
      'order-1',
      STATUS_A,
      '2026-01-15T10:30:00.000Z',
    );

    const cleanup = controller.streamEvents(
      streamDouble.stream as unknown as SseStream,
    );

    expect(streamDouble.headers['Content-Type']).toBe('text/event-stream');
    expect(streamDouble.headers['Cache-Control']).toBe('no-cache');
    expect(queryDouble.query.subscribe).toHaveBeenCalledTimes(1);

    queryDouble.emit(event);

    const serialized = JSON.stringify(event.toJSON());
    expect(
      streamDouble.writes.some(
        (chunk) => chunk.startsWith('data: ') && chunk.includes(serialized),
      ),
    ).toBe(true);

    for (const listener of [...streamDouble.closeListeners]) {
      listener();
    }

    expect(queryDouble.unsubscribe).toHaveBeenCalledTimes(1);

    cleanup();
    expect(queryDouble.unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('oculta un fallo de consulta', async () => {
    const queryDouble = createQueryDouble();
    const controller = new OrderEventsController(
      queryDouble.query as unknown as OrderEventsQuery,
    );
    queryDouble.query.snapshot.mockRejectedValue(
      new Error('detalle interno del puerto 5432'),
    );

    let captured: unknown;
    try {
      await controller.getSnapshot();
    } catch (error) {
      captured = error;
    }

    expect(captured).toBeInstanceOf(HttpException);
    const httpError = captured as HttpException;
    expect(httpError.getStatus()).toBe(HttpStatus.INTERNAL_SERVER_ERROR);

    const body = JSON.stringify(httpError.getResponse());
    expect(body).toContain('No fue posible consultar');
    expect(body).not.toContain('5432');
    expect(body).not.toContain('detalle interno');
    expect(body.toLowerCase()).not.toContain('stack');
  });
});

// === ARCHIVO: api/src/orders/domain/kafka-publish-error.model.ts ===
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

// === ARCHIVO: api/src/orders/ports/order-status-event-sink.port.ts ===
import { OrderStatusEvent } from '../domain/order-status-event.model';

export const ORDER_STATUS_EVENT_SINK = Symbol('OrderStatusEventSink');

/**
 * Contrato que el caso de uso necesita para entregar un evento ya validado.
 * La implementación concreta puede ser Kafka, una cola o un doble en memoria.
 */
export interface OrderStatusEventSinkContract {
  publish(event: OrderStatusEvent): Promise<void>;
}

export abstract class OrderStatusEventSink
  implements OrderStatusEventSinkContract
{
  abstract publish(event: OrderStatusEvent): Promise<void>;
}

// === ARCHIVO: api/src/orders/ports/kafka-producer-client.port.ts ===
import { KafkaConnectionSettings } from '../domain/kafka-connection-settings.model';
import { SerializedOrderEventMessage } from '../domain/order-status-event.model';

export const KAFKA_PRODUCER_CLIENT = Symbol('KafkaProducerClient');

export interface KafkaProducerRecord {
  topic: string;
  messages: SerializedOrderEventMessage[];
  acks?: number;
  timeout?: number;
}

/**
 * Puerto del cliente productor: permite reemplazar KafkaJS por dobles de prueba
 * sin modificar el adaptador que serializa y publica los eventos.
 */
export abstract class KafkaProducerClient {
  abstract connect(): Promise<void>;

  abstract send(record: KafkaProducerRecord): Promise<unknown>;

  abstract disconnect(): Promise<void>;
}

export interface KafkaProducerClientFactory {
  create(settings: KafkaConnectionSettings): KafkaProducerClient;
}

// === ARCHIVO: api/src/orders/infrastructure/kafka/kafkajs-producer.client.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable, OnModuleDestroy, Optional } from '@nestjs/common';
import { Kafka } from 'kafkajs';
import type { Producer, ProducerRecord } from 'kafkajs';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaProducerClient } from '../../ports/kafka-producer-client.port';

export type KafkaHeaderValue =
  | string
  | Uint8Array
  | readonly (string | Uint8Array)[]
  | undefined;

export interface KafkaProducerMessage {
  readonly key?: string | Uint8Array | null;
  readonly value?: string | Uint8Array | null;
  readonly timestamp?: string;
  readonly headers?: Readonly<Record<string, KafkaHeaderValue>>;
}

export interface KafkaProducerSendRecord {
  readonly topic: string;
  readonly messages: readonly KafkaProducerMessage[];
}

/**
 * Adaptador de transporte sobre el productor de KafkaJS.
 * Solo traduce registros y cabeceras al formato del cliente; el ciclo de vida
 * de la conexión lo coordina el adaptador de publicación de eventos.
 */
@Injectable()
export class KafkaJsProducerClient
  implements KafkaProducerClient, OnModuleDestroy
{
  private readonly settings: KafkaConnectionSettings;
  private readonly producer: Producer;
  private disconnectPromise: Promise<void> | null = null;
  private connected = false;

  constructor(@Optional() settings?: KafkaConnectionSettings) {
    this.settings = settings ?? KafkaConnectionSettings.fromEnv();

    const clientOptions = this.settings.toClientOptions();
    const retry = {
      retries: this.settings.retryAttempts,
      initialRetryTime: this.settings.retryInitialDelayMs,
      maxRetryTime: this.settings.retryMaxDelayMs,
    };

    const kafka = new Kafka({
      clientId: clientOptions.clientId,
      brokers: [...clientOptions.brokers],
      connectionTimeout: clientOptions.connectionTimeout,
      requestTimeout: clientOptions.requestTimeout,
      retry,
    });

    this.producer = kafka.producer({
      idempotent: true,
      maxInFlightRequests: 5,
      retry,
    });
  }

  /** Primitiva de transporte exigida por el puerto; no guarda estado de reintento. */
  async connect(): Promise<void> {
    throw new Error('TODO(reto): connect');
  }

  send(record: KafkaProducerSendRecord): Promise<any>;
  send(
    topic: string,
    messages: readonly KafkaProducerMessage[],
  ): Promise<any>;
  async send(
    recordOrTopic: KafkaProducerSendRecord | string,
    messages?: readonly KafkaProducerMessage[],
  ): Promise<any> {
    const record: KafkaProducerSendRecord =
      typeof recordOrTopic === 'string'
        ? { topic: recordOrTopic, messages: messages ?? [] }
        : recordOrTopic;

    this.validateRecord(record);

    if (!this.connected) {
      await this.connect();
    }

    const request: ProducerRecord = {
      topic: record.topic.trim(),
      messages: record.messages.map((message) => ({
        key: this.toKafkaValue(message.key),
        value: this.toKafkaValue(message.value),
        timestamp: message.timestamp,
        headers: this.toKafkaHeaders(message.headers),
      })),
      // Espera la confirmación de todas las réplicas sincronizadas.
      acks: -1,
      timeout: this.settings.requestTimeoutMs,
    };

    return this.producer.send(request);
  }

  async disconnect(): Promise<void> {
    if (this.disconnectPromise) {
      return this.disconnectPromise;
    }

    this.disconnectPromise = this.closeProducer();
    try {
      await this.disconnectPromise;
    } finally {
      this.disconnectPromise = null;
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.disconnect();
  }

  private async closeProducer(): Promise<void> {
    if (!this.connected) {
      return;
    }

    try {
      await this.producer.disconnect();
    } finally {
      this.connected = false;
    }
  }

  private validateRecord(record: KafkaProducerSendRecord): void {
    if (!record || typeof record.topic !== 'string' || !record.topic.trim()) {
      throw new TypeError('El topic de Kafka es obligatorio.');
    }

    if (!Array.isArray(record.messages) || record.messages.length === 0) {
      throw new RangeError(
        'La publicación de Kafka debe contener al menos un mensaje.',
      );
    }
  }

  private toKafkaValue(
    value: string | Uint8Array | null | undefined,
  ): string | Buffer | null {
    if (value === null || value === undefined) {
      return null;
    }

    return typeof value === 'string' ? value : Buffer.from(value);
  }

  private toKafkaHeaders(
    headers: Readonly<Record<string, KafkaHeaderValue>> | undefined,
  ): Record<string, string | Buffer | Array<string | Buffer>> | undefined {
    if (!headers) {
      return undefined;
    }

    const normalized: Record<
      string,
      string | Buffer | Array<string | Buffer>
    > = {};

    for (const [key, value] of Object.entries(headers)) {
      if (value === undefined) {
        continue;
      }

      if (typeof value === 'string') {
        normalized[key] = value;
        continue;
      }

      if (value instanceof Uint8Array) {
        normalized[key] = Buffer.from(value);
        continue;
      }

      normalized[key] = value.map((entry) =>
        typeof entry === 'string' ? entry : Buffer.from(entry),
      );
    }

    return normalized;
  }
}

export { KafkaJsProducerClient as KafkajsProducerClient };
export default KafkaJsProducerClient;

// === ARCHIVO: api/src/orders/presentation/http/order-events-ingestion.controller.ts ===
import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  ServiceUnavailableException,
  ValidationPipe,
} from '@nestjs/common';
import {
  OrderEventPublisher,
  OrderEventValidationError,
} from '../../application/order-event-publisher.service';
import { OrderStatusEvent } from '../../domain/order-status-event.model';
import { PublishOrderStatusCommand } from '../../domain/publish-order-status.command';

const publishCommandValidationPipe = new ValidationPipe({
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: true,
  expectedType: PublishOrderStatusCommand,
});

@Controller('orders')
export class OrderEventsIngestionController {
  constructor(private readonly orderEventPublisher: OrderEventPublisher) {}

  @Post('events')
  @HttpCode(HttpStatus.ACCEPTED)
  async publishOrderStatus(
    @Body(publishCommandValidationPipe)
    command: PublishOrderStatusCommand,
  ): Promise<OrderStatusEvent> {
    let event: OrderStatusEvent;

    try {
      event = command.toEvent();
    } catch {
      throw new BadRequestException(
        'El evento de estado de la orden no es válido.',
      );
    }

    try {
      await this.orderEventPublisher.publish(command);
      return event;
    } catch (error) {
      if (error instanceof OrderEventValidationError) {
        throw new BadRequestException(error.message);
      }

      throw new ServiceUnavailableException(
        'No fue posible publicar el evento de estado de la orden.',
      );
    }
  }
}

// === ARCHIVO: api/src/orders/ports/order-event-handler.port.ts ===
import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';

/**
 * Puerto de entrada para entregar al núcleo los eventos que ya fueron
 * deserializados por un adaptador de mensajería.
 *
 * Los metadatos viajan por separado para que las decisiones de proyección
 * puedan usar la posición real del mensaje sin acoplar el dominio a Kafka.
 */
export abstract class OrderEventHandler {
  abstract handle(
    event: OrderStatusEvent,
    metadata: KafkaMessageMetadata,
  ): Promise<void>;
}

/**
 * Tokens de inyección. Se exponen como alias de la misma clase abstracta
 * para que el puerto pueda utilizarse tanto como tipo como token de NestJS.
 */
export const ORDER_EVENT_HANDLER = OrderEventHandler;
export const ORDER_EVENT_HANDLER_PORT = OrderEventHandler;
export const ORDER_EVENT_HANDLER_TOKEN = OrderEventHandler;

// === ARCHIVO: api/src/orders/ports/order-events-query.port.ts ===
import { OrderProjection } from '../domain/order-projection.model';
import { OrderStatusEvent } from '../domain/order-status-event.model';

export type OrderProjectionListener = (event: OrderStatusEvent) => void;

export type UnsubscribeFromOrderEvents = () => void;

/**
 * Puerto de consulta para las proyecciones de órdenes.
 *
 * La instantánea permite reconstruir el estado inicial de un cliente y la
 * suscripción entrega únicamente los eventos que ya fueron aplicados a la
 * proyección, evitando publicar cambios antes de actualizar el estado.
 */
export abstract class OrderEventsQuery {
  abstract snapshot(): Promise<OrderProjection[]>;

  abstract subscribe(
    listener: OrderProjectionListener,
  ): UnsubscribeFromOrderEvents;
}

/**
 * Tokens de inyección compatibles con el uso directo de la clase abstracta.
 */
export const ORDER_EVENTS_QUERY = OrderEventsQuery;
export const ORDER_EVENTS_QUERY_PORT = OrderEventsQuery;
export const ORDER_EVENTS_QUERY_TOKEN = OrderEventsQuery;

// === ARCHIVO: api/src/orders/ports/kafka-consumer-client.port.ts ===
import { KafkaMessageMetadata } from '../domain/kafka-message-metadata.model';

export interface KafkaConsumerMessageContent {
  readonly offset: string | number;
  readonly key?: string | Uint8Array | null;
  readonly value?: string | Uint8Array | null;
  readonly timestamp?: string | number | Date | null;
  readonly headers?: Readonly<Record<string, unknown>>;
  readonly [attribute: string]: unknown;
}

/**
 * Forma neutral del mensaje entregado por el cliente consumidor.
 *
 * Conserva el sobre de Kafka para que el adaptador pueda deserializar el
 * valor y construir los metadatos sin depender de los tipos del SDK.
 */
export interface KafkaConsumerMessage {
  readonly topic: string;
  readonly partition: number;
  readonly message: KafkaConsumerMessageContent;
  readonly metadata?: KafkaMessageMetadata;
  readonly [attribute: string]: unknown;
}

export type KafkaConsumerPayload = KafkaConsumerMessage;

export type KafkaConsumerMessageHandler = (
  payload: KafkaConsumerMessage,
) => Promise<void>;

/**
 * Abstracción del consumidor Kafka utilizada por el adaptador de entrada.
 * La implementación concreta administra la conexión del SDK y entrega cada
 * mensaje junto con su sobre original y sus metadatos.
 */
export abstract class KafkaConsumerClient {
  abstract connect(): Promise<void>;

  abstract subscribe(topic: string): Promise<void>;

  abstract run(handler: KafkaConsumerMessageHandler): Promise<void>;

  abstract disconnect(): Promise<void>;
}

/**
 * Tokens de inyección para enlazar el cliente concreto sin acoplar el
 * adaptador de consumo a KafkaJS.
 */
export const KAFKA_CONSUMER_CLIENT = KafkaConsumerClient;
export const KAFKA_CONSUMER_CLIENT_PORT = KafkaConsumerClient;
export const KAFKA_CONSUMER_CLIENT_TOKEN = KafkaConsumerClient;

// === ARCHIVO: api/src/orders/infrastructure/kafka/kafkajs-consumer.client.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Consumer,
  EachMessagePayload,
  IHeaders,
  Kafka,
  KafkaConfig,
  logLevel,
} from 'kafkajs';
import { Injectable, Logger, OnModuleDestroy, Optional } from '@nestjs/common';
import { KafkaConnectionSettings } from '../../domain/kafka-connection-settings.model';
import { KafkaConsumerClient } from '../../ports/kafka-consumer-client.port';

type KafkaMessageHandler = (payload: unknown) => Promise<void>;

interface KafkaConsumerEnvelope {
  topic: string;
  partition: number;
  offset: string;
  key: string | null;
  value: string;
  timestamp: string;
  headers: Record<string, string>;
  message: {
    topic: string;
    partition: number;
    offset: string;
    key: string | null;
    value: string;
    timestamp: string;
    headers: Record<string, string>;
  };
}

/**
 * Adaptador de transporte sobre el consumidor de KafkaJS.
 * Normaliza cada mensaje en un sobre tipado y aísla los fallos por mensaje
 * para que una carga defectuosa no detenga el consumo de la partición.
 */
@Injectable()
export class KafkaJsConsumerClient
  implements KafkaConsumerClient, OnModuleDestroy
{
  private readonly logger = new Logger(KafkaJsConsumerClient.name);
  private readonly settings: KafkaConnectionSettings;
  private readonly kafka: Kafka;
  private readonly consumer: Consumer;
  private connected = false;
  private running = false;
  private handler: KafkaMessageHandler | null = null;

  constructor(@Optional() settings?: KafkaConnectionSettings) {
    this.settings = settings ?? KafkaConnectionSettings.fromEnv();

    const clientOptions = this.settings.toClientOptions();
    const consumerOptions = this.settings.toConsumerOptions();

    const kafkaConfig: KafkaConfig = {
      clientId: clientOptions.clientId,
      brokers: [...clientOptions.brokers],
      connectionTimeout: clientOptions.connectionTimeout,
      requestTimeout: clientOptions.requestTimeout,
      retry: { ...clientOptions.retry },
      logLevel: logLevel.WARN,
    };

    this.kafka = new Kafka(kafkaConfig);
    this.consumer = this.kafka.consumer({
      groupId: consumerOptions.groupId,
      sessionTimeout: consumerOptions.sessionTimeout,
      heartbeatInterval: consumerOptions.heartbeatInterval,
      allowAutoTopicCreation: consumerOptions.allowAutoTopicCreation,
    });
  }

  /** Primitiva de transporte exigida por el puerto. */
  async connect(): Promise<void> {
    throw new Error('TODO(reto): connect');
  }

  /** Suscripción primitiva al topic resuelto; el reparto de eventos lo decide el servicio de proyección. */
  async subscribe(topic: string): Promise<void> {
    throw new Error('TODO(reto): subscribe');
  }

  async run(handler: KafkaMessageHandler): Promise<void> {
    if (typeof handler !== 'function') {
      throw new TypeError('The Kafka consumer requires a message handler.');
    }

    await this.connect();
    this.handler = handler;

    if (this.running) {
      return;
    }

    await this.consumer.run({
      autoCommit: true,
      eachMessage: async (payload: EachMessagePayload) => {
        await this.dispatch(payload);
      },
    });

    this.running = true;
    this.logger.log(
      `Kafka consumer running with group ${this.settings.groupId} on topic ${this.settings.topic}.`,
    );
  }

  async disconnect(): Promise<void> {
    this.handler = null;
    this.running = false;

    if (!this.connected) {
      return;
    }

    this.connected = false;

    try {
      await this.consumer.disconnect();
      this.logger.log('Kafka consumer connection released.');
    } catch (error) {
      this.logger.warn(
        `Kafka consumer disconnect failed: ${this.describeError(error)}`,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.disconnect();
  }

  private resolveTopic(topic: string): string {
    const requested = typeof topic === 'string' ? topic.trim() : '';
    const resolved = requested || this.settings.topic;

    if (!resolved) {
      throw new Error('No Kafka topic configured for the subscription.');
    }

    return resolved;
  }

  private async dispatch(payload: EachMessagePayload): Promise<void> {
    const handler = this.handler;

    if (!handler) {
      return;
    }

    const envelope = this.toEnvelope(payload);

    try {
      if (typeof payload.heartbeat === 'function') {
        await payload.heartbeat();
      }

      await handler(envelope);
    } catch (error) {
      // Un mensaje defectuoso se omite para no detener el consumo de la partición.
      this.logger.error(
        `Failed to process ${envelope.topic}[${envelope.partition}] offset ${envelope.offset}: ${this.describeError(
          error,
        )}`,
      );
    }
  }

  private toEnvelope(payload: EachMessagePayload): KafkaConsumerEnvelope {
    const { topic, partition, message } = payload;
    const offset =
      typeof message.offset === 'string'
        ? message.offset
        : String(message.offset ?? '0');
    const key = this.decodeValue(message.key);
    const value = this.decodeValue(message.value) ?? '';
    const timestamp = this.normalizeTimestamp(message.timestamp);
    const headers = this.normalizeHeaders(message.headers);

    const rawMessage = {
      topic,
      partition,
      offset,
      key,
      value,
      timestamp,
      headers,
    };

    return {
      topic,
      partition,
      offset,
      key,
      value,
      timestamp,
      headers,
      message: rawMessage,
    };
  }

  private decodeValue(
    value: Buffer | Uint8Array | string | null | undefined,
  ): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    if (typeof value === 'string') {
      return value;
    }

    return Buffer.from(value).toString('utf8');
  }

  private normalizeTimestamp(timestamp: string | undefined): string {
    if (typeof timestamp === 'string' && /^\d+$/.test(timestamp.trim())) {
      return String(Number(timestamp.trim()));
    }

    const parsed = timestamp ? Date.parse(timestamp) : Number.NaN;
    return Number.isFinite(parsed) ? String(parsed) : String(Date.now());
  }

  private normalizeHeaders(headers: IHeaders | undefined): Record<string, string> {
    if (!headers) {
      return {};
    }

    const normalized: Record<string, string> = {};

    for (const [name, rawValue] of Object.entries(headers)) {
      const headerValue = Array.isArray(rawValue) ? rawValue[0] : rawValue;
      const decoded = this.decodeValue(headerValue ?? null);

      if (decoded !== null) {
        normalized[name] = decoded;
      }
    }

    return normalized;
  }

  private describeError(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }
}

// === ARCHIVO: api/src/orders/presentation/sse/sse-stream.model.ts ===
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

// === ARCHIVO: api/src/orders/presentation/sse/express-sse-stream.ts ===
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

// === ARCHIVO: api/src/main.ts ===
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const DEFAULT_PORT = 3000;
const DEFAULT_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:4200',
  'http://localhost:5173',
];

function resolvePort(rawValue: string | undefined): number {
  const normalized = rawValue?.trim();
  if (!normalized) {
    return DEFAULT_PORT;
  }

  const port = Number(normalized);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new RangeError(
      `PORT must be an integer between 1 and 65535. Received: ${rawValue}`,
    );
  }

  return port;
}

function resolveCorsOrigin(
  rawValue: string | undefined,
): boolean | string[] {
  const configuredOrigins = (rawValue ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  if (configuredOrigins.length === 0) {
    return DEFAULT_CORS_ORIGINS;
  }

  if (configuredOrigins.includes('*')) {
    return true;
  }

  return [...new Set(configuredOrigins)];
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: resolveCorsOrigin(process.env.CORS_ORIGIN),
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept', 'Last-Event-ID'],
    exposedHeaders: ['Cache-Control', 'Content-Type'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port, '0.0.0.0');
  logger.log(`HTTP server listening on port ${port}.`);
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const details =
    error instanceof Error ? (error.stack ?? error.message) : String(error);

  logger.error('The application could not be started.', details);
  process.exit(1);
});

// === ARCHIVO: api/src/app.module.ts ===
import {
  Injectable,
  Logger,
  Module,
  type OnApplicationBootstrap,
  type OnApplicationShutdown,
} from '@nestjs/common';
import { OrderEventProjectionService } from './orders/application/order-event-projection.service';
import { OrderEventPublisher } from './orders/application/order-event-publisher.service';
import { KafkaConnectionSettings } from './orders/domain/kafka-connection-settings.model';
import { KafkaEventProducer } from './orders/infrastructure/kafka/kafka-event-producer.adapter';
import { KafkaOrderEventConsumer } from './orders/infrastructure/kafka/kafka-order-event-consumer.adapter';
import { KafkaJsConsumerClient } from './orders/infrastructure/kafka/kafkajs-consumer.client';
import { KafkaJsProducerClient } from './orders/infrastructure/kafka/kafkajs-producer.client';
import { KafkaConsumerClient } from './orders/ports/kafka-consumer-client.port';
import { KafkaProducerClient } from './orders/ports/kafka-producer-client.port';
import { OrderEventHandler } from './orders/ports/order-event-handler.port';
import { OrderEventsQuery } from './orders/ports/order-events-query.port';
import { OrderStatusEventSink } from './orders/ports/order-status-event-sink.port';
import { OrderEventsIngestionController } from './orders/presentation/http/order-events-ingestion.controller';
import { OrderEventsController } from './orders/presentation/http/order-events.controller';

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.stack ?? error.message;
  }

  return String(error);
}

@Injectable()
class KafkaConsumerLifecycle
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger(KafkaConsumerLifecycle.name);
  private consumerStart: Promise<void> | null = null;

  constructor(private readonly consumer: KafkaOrderEventConsumer) {}

  onApplicationBootstrap(): void {
    this.consumerStart = this.startConsumer();
  }

  async onApplicationShutdown(): Promise<void> {
    if (this.consumerStart) {
      await this.consumerStart;
    }

    try {
      await this.consumer.stop();
      this.logger.log('Kafka consumer stopped.');
    } catch (error) {
      this.logger.warn(
        `Kafka consumer shutdown reported an error: ${describeError(error)}`,
      );
    }
  }

  private async startConsumer(): Promise<void> {
    try {
      await this.consumer.start();
      this.logger.log('Kafka consumer started.');
    } catch (error) {
      this.logger.error(
        `Kafka consumer could not be started: ${describeError(error)}`,
      );
    }
  }
}

@Module({
  controllers: [OrderEventsController, OrderEventsIngestionController],
  providers: [
    {
      provide: KafkaConnectionSettings,
      useFactory: (): KafkaConnectionSettings =>
        KafkaConnectionSettings.fromEnvironment(),
    },
    KafkaJsProducerClient,
    {
      provide: KafkaProducerClient,
      useExisting: KafkaJsProducerClient,
    },
    KafkaJsConsumerClient,
    {
      provide: KafkaConsumerClient,
      useExisting: KafkaJsConsumerClient,
    },
    KafkaEventProducer,
    {
      provide: OrderStatusEventSink,
      useExisting: KafkaEventProducer,
    },
    OrderEventProjectionService,
    {
      provide: OrderEventHandler,
      useExisting: OrderEventProjectionService,
    },
    {
      provide: OrderEventsQuery,
      useExisting: OrderEventProjectionService,
    },
    OrderEventPublisher,
    KafkaOrderEventConsumer,
    KafkaConsumerLifecycle,
  ],
})
export class AppModule {}

// === ARCHIVO: client/src/app/app.component.ts ===
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main class="app-shell">
      <header class="app-header">
        <p class="app-eyebrow">Operations</p>
        <h1>Order Events</h1>
      </header>
      <section class="app-content" aria-label="Order events workspace"></section>
    </main>
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100%;
        color: #172033;
        background: #f5f7fb;
        font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      .app-shell {
        min-height: 100vh;
      }

      .app-header {
        padding: 1.5rem 2rem;
        border-bottom: 1px solid #dfe4ee;
        background: #ffffff;
      }

      .app-eyebrow {
        margin: 0 0 0.25rem;
        color: #5d6b82;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      h1 {
        margin: 0;
        font-size: 1.5rem;
        line-height: 1.2;
      }

      .app-content {
        padding: 2rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}

// === ARCHIVO: client/package.json ===
{
  "name": "reto-angular",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "ng": "ng",
    "build": "ng build"
  },
  "dependencies": {
    "@angular/animations": "19.2.25",
    "@angular/common": "19.2.25",
    "@angular/compiler": "19.2.25",
    "@angular/core": "19.2.25",
    "@angular/forms": "19.2.25",
    "@angular/platform-browser": "19.2.25",
    "@angular/platform-browser-dynamic": "19.2.25",
    "@angular/router": "19.2.25",
    "rxjs": "7.8.2",
    "tslib": "2.9.1",
    "zone.js": "0.15.1"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "19.2.27",
    "@angular/cli": "19.2.27",
    "@angular/compiler-cli": "19.2.25",
    "typescript": "5.7.3"
  }
}

// === ARCHIVO: client/angular.json ===
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "analytics": false
  },
  "newProjectRoot": "projects",
  "projects": {
    "reto": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:application",
          "options": {
            "outputPath": "dist/reto",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "polyfills": [
              "zone.js"
            ],
            "tsConfig": "tsconfig.app.json",
            "assets": [],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "1MB",
                  "maximumError": "2MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "16kB",
                  "maximumError": "32kB"
                }
              ],
              "outputHashing": "all"
            }
          },
          "defaultConfiguration": "production"
        }
      }
    }
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "strict": true,
    "strictPropertyInitialization": false,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": false,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "experimentalDecorators": true,
    "moduleResolution": "bundler",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "lib": [
      "ES2022",
      "dom"
    ]
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}

// === ARCHIVO: client/tsconfig.app.json ===
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": [
    "src/main.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: client/src/index.html ===
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Reto</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <app-root></app-root>
</body>
</html>

// === ARCHIVO: client/src/styles.css ===
/* estilos globales */

// === ARCHIVO: client/src/main.ts ===
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));

// === ARCHIVO: client/src/app/app.config.ts ===
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
    providers: [provideHttpClient(), provideRouter([])],
};

// === ARCHIVO: client/src/app/orders/domain/order-status-event.model.ts ===
export type OrderStatus = string;

export interface OrderStatusEvent {
  readonly eventId: string;
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly occurredAt: string;
}

export const ORDER_STATUS_EVENT_FIELDS = [
  'eventId',
  'orderId',
  'status',
  'occurredAt',
] as const;

export type OrderStatusEventField = (typeof ORDER_STATUS_EVENT_FIELDS)[number];

export interface OrderEventValidationIssue {
  readonly field: OrderStatusEventField | 'event';
  readonly message: string;
}

export interface OrderEventValidationResult {
  readonly valid: boolean;
  readonly event: OrderStatusEvent | null;
  readonly issues: readonly OrderEventValidationIssue[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonBlankText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isReadableTimestamp(value: string): boolean {
  return Number.isFinite(Date.parse(value));
}

export function validateOrderStatusEvent(
  candidate: unknown,
): OrderEventValidationResult {
  if (!isRecord(candidate)) {
    return {
      valid: false,
      event: null,
      issues: [
        {
          field: 'event',
          message: 'El mensaje recibido no contiene un objeto de evento.',
        },
      ],
    };
  }

  const eventId = candidate['eventId'];
  const orderId = candidate['orderId'];
  const status = candidate['status'];
  const occurredAt = candidate['occurredAt'];
  const issues: OrderEventValidationIssue[] = [];

  if (!isNonBlankText(eventId)) {
    issues.push({
      field: 'eventId',
      message: 'eventId debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(orderId)) {
    issues.push({
      field: 'orderId',
      message: 'orderId debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(status)) {
    issues.push({
      field: 'status',
      message: 'status debe ser un texto no vacío.',
    });
  }

  if (!isNonBlankText(occurredAt)) {
    issues.push({
      field: 'occurredAt',
      message: 'occurredAt debe ser un texto no vacío.',
    });
  } else if (!isReadableTimestamp(occurredAt)) {
    issues.push({
      field: 'occurredAt',
      message: 'occurredAt debe representar una fecha interpretable.',
    });
  }

  if (issues.length > 0) {
    return { valid: false, event: null, issues };
  }

  return {
    valid: true,
    event: {
      eventId: eventId as string,
      orderId: orderId as string,
      status: status as OrderStatus,
      occurredAt: occurredAt as string,
    },
    issues: [],
  };
}

export function isOrderStatusEvent(value: unknown): value is OrderStatusEvent {
  return validateOrderStatusEvent(value).valid;
}

export function parseOrderStatusEvent(
  value: unknown,
): OrderStatusEvent | null {
  return validateOrderStatusEvent(value).event;
}

export function isSameOrderStatusEvent(
  left: OrderStatusEvent,
  right: OrderStatusEvent,
): boolean {
  return (
    left.eventId === right.eventId &&
    left.orderId === right.orderId &&
    left.status === right.status &&
    left.occurredAt === right.occurredAt
  );
}

// === ARCHIVO: client/src/app/orders/domain/order-projection.model.ts ===
import type { OrderStatus } from './order-status-event.model';

export interface OrderProjection {
  readonly orderId: string;
  readonly status: OrderStatus;
  readonly lastEventId: string;
  readonly lastOccurredAt: string;
  readonly updatedAt: string;
}

export type OrderProjectionField = keyof OrderProjection;

export const ORDER_PROJECTION_FIELDS = [
  'orderId',
  'status',
  'lastEventId',
  'lastOccurredAt',
  'updatedAt',
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonBlankText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isText(value: unknown): value is string {
  return typeof value === 'string';
}

export function isOrderProjection(value: unknown): value is OrderProjection {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonBlankText(value['orderId']) &&
    isNonBlankText(value['status']) &&
    isText(value['lastEventId']) &&
    isText(value['lastOccurredAt']) &&
    isText(value['updatedAt'])
  );
}

export function projectionActivityTimestamp(
  projection: OrderProjection,
): number {
  const occurredAt = Date.parse(projection.lastOccurredAt);
  const updatedAt = Date.parse(projection.updatedAt);
  const validOccurredAt = Number.isFinite(occurredAt) ? occurredAt : 0;
  const validUpdatedAt = Number.isFinite(updatedAt) ? updatedAt : 0;

  return Math.max(validOccurredAt, validUpdatedAt);
}

export function selectLatestOrderProjection(
  current: OrderProjection,
  candidate: OrderProjection,
): OrderProjection {
  if (current.orderId !== candidate.orderId) {
    return candidate;
  }

  if (current.lastEventId === candidate.lastEventId) {
    return current;
  }

  return projectionActivityTimestamp(candidate) >=
    projectionActivityTimestamp(current)
    ? candidate
    : current;
}

export function mergeOrderProjectionLists(
  current: readonly OrderProjection[],
  incoming: readonly OrderProjection[],
): OrderProjection[] {
  const projectionsByOrderId = new Map<string, OrderProjection>();

  for (const projection of [...current, ...incoming]) {
    const existing = projectionsByOrderId.get(projection.orderId);
    projectionsByOrderId.set(
      projection.orderId,
      existing
        ? selectLatestOrderProjection(existing, projection)
        : projection,
    );
  }

  return Array.from(projectionsByOrderId.values());
}

export function sortOrderProjectionsByRecentActivity(
  projections: readonly OrderProjection[],
): OrderProjection[] {
  return [...projections].sort((left, right) => {
    const activityDifference =
      projectionActivityTimestamp(right) - projectionActivityTimestamp(left);

    return activityDifference !== 0
      ? activityDifference
      : left.orderId.localeCompare(right.orderId);
  });
}

// === ARCHIVO: client/src/app/orders/domain/order-board-state.model.ts ===
import {
  mergeOrderProjectionLists,
  selectLatestOrderProjection,
  sortOrderProjectionsByRecentActivity,
  type OrderProjection,
} from './order-projection.model';

export type OrderConnectionStatus =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'live'
  | 'reconnecting'
  | 'disconnected'
  | 'offline'
  | 'error';

export type OrderBoardSeverity = 'info' | 'warning' | 'error';

export type OrderBoardDiagnosticCode = string;

export interface OrderBoardDiagnostic {
  readonly code: OrderBoardDiagnosticCode;
  readonly message: string;
  readonly severity: OrderBoardSeverity;
  readonly occurredAt: string;
  readonly recoverable: boolean;
  readonly eventId?: string;
  readonly orderId?: string;
}

export interface OrderBoardState {
  readonly orders: readonly OrderProjection[];
  readonly connectionStatus: OrderConnectionStatus;
  readonly lastDiagnostic: OrderBoardDiagnostic | null;
  readonly lastEventId: string | null;
  readonly lastSnapshotAt: string | null;
  readonly lastEventAt: string | null;
  readonly pendingEventCount: number;
}

export const ORDER_CONNECTION_STATUSES = [
  'idle',
  'connecting',
  'connected',
  'live',
  'reconnecting',
  'disconnected',
  'offline',
  'error',
] as const;

export const INITIAL_ORDER_BOARD_STATE: OrderBoardState = Object.freeze({
  orders: Object.freeze([]),
  connectionStatus: 'idle',
  lastDiagnostic: null,
  lastEventId: null,
  lastSnapshotAt: null,
  lastEventAt: null,
  pendingEventCount: 0,
});

export function createInitialOrderBoardState(
  overrides: Partial<OrderBoardState> = {},
): OrderBoardState {
  return {
    ...INITIAL_ORDER_BOARD_STATE,
    ...overrides,
    orders: overrides.orders ?? [],
  };
}

export function upsertOrderProjection(
  state: OrderBoardState,
  projection: OrderProjection,
): OrderBoardState {
  const currentIndex = state.orders.findIndex(
    (current) => current.orderId === projection.orderId,
  );

  if (currentIndex < 0) {
    return {
      ...state,
      orders: [...state.orders, projection],
      lastEventId: projection.lastEventId,
      lastEventAt: projection.lastOccurredAt,
    };
  }

  const currentProjection = state.orders[currentIndex];
  const selectedProjection = selectLatestOrderProjection(
    currentProjection,
    projection,
  );

  if (selectedProjection === currentProjection) {
    return state;
  }

  const orders = [...state.orders];
  orders[currentIndex] = selectedProjection;

  return {
    ...state,
    orders,
    lastEventId: selectedProjection.lastEventId,
    lastEventAt: selectedProjection.lastOccurredAt,
  };
}

export function applyOrderSnapshot(
  state: OrderBoardState,
  snapshot: readonly OrderProjection[],
  receivedAt: string,
): OrderBoardState {
  const mergedOrders = mergeOrderProjectionLists(state.orders, snapshot);
  const mostRecentOrder = sortOrderProjectionsByRecentActivity(mergedOrders)[0];

  return {
    ...state,
    orders: mergedOrders,
    lastSnapshotAt: receivedAt,
    lastEventId: state.lastEventId ?? mostRecentOrder?.lastEventId ?? null,
    lastEventAt: state.lastEventAt ?? mostRecentOrder?.lastOccurredAt ?? null,
    pendingEventCount: 0,
  };
}

export function withOrderBoardConnection(
  state: OrderBoardState,
  connectionStatus: OrderConnectionStatus,
  diagnostic: OrderBoardDiagnostic | null = state.lastDiagnostic,
): OrderBoardState {
  if (
    state.connectionStatus === connectionStatus &&
    state.lastDiagnostic === diagnostic
  ) {
    return state;
  }

  return {
    ...state,
    connectionStatus,
    lastDiagnostic: diagnostic,
  };
}

export function withOrderBoardDiagnostic(
  state: OrderBoardState,
  diagnostic: OrderBoardDiagnostic,
): OrderBoardState {
  return {
    ...state,
    lastDiagnostic: diagnostic,
  };
}

export function withPendingEventCount(
  state: OrderBoardState,
  pendingEventCount: number,
): OrderBoardState {
  return {
    ...state,
    pendingEventCount: Math.max(0, pendingEventCount),
  };
}

export function findOrderProjection(
  state: OrderBoardState,
  orderId: string,
): OrderProjection | undefined {
  return state.orders.find((projection) => projection.orderId === orderId);
}

export function hasLiveOrderConnection(state: OrderBoardState): boolean {
  return (
    state.connectionStatus === 'connected' ||
    state.connectionStatus === 'live'
  );
}

// === ARCHIVO: client/src/app/orders/ports/order-events-gateway.port.ts ===
import { InjectionToken } from '@angular/core';
import type { Observable, Subscription } from 'rxjs';
import type { OrderProjection } from '../domain/order-projection.model';
import type { OrderStatusEvent } from '../domain/order-status-event.model';

export const ORDER_SNAPSHOT_PATH = '/orders';
export const ORDER_EVENT_STREAM_PATH = '/orders/events';

export interface OrderEventsGateway {
  getOrderSnapshot(): Observable<OrderProjection[]>;
  streamOrderEvents(): Observable<OrderStatusEvent>;
  closeEventStream?(): void;
}

export interface OrderEventsGatewayPort extends OrderEventsGateway {}

export const ORDER_EVENTS_GATEWAY =
  new InjectionToken<OrderEventsGateway>('OrderEventsGateway');

export const ORDER_EVENTS_GATEWAY_PORT = ORDER_EVENTS_GATEWAY;

export const OrderEventsGateway = ORDER_EVENTS_GATEWAY;
export const OrderEventsGatewayPort = ORDER_EVENTS_GATEWAY;

export interface OrderEventsGatewayPaths {
  readonly snapshot: typeof ORDER_SNAPSHOT_PATH;
  readonly eventStream: typeof ORDER_EVENT_STREAM_PATH;
}

export const ORDER_EVENTS_GATEWAY_PATHS: OrderEventsGatewayPaths = {
  snapshot: ORDER_SNAPSHOT_PATH,
  eventStream: ORDER_EVENT_STREAM_PATH,
};

export function isOrderEventsGateway(
  value: unknown,
): value is OrderEventsGateway {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate['getOrderSnapshot'] === 'function' &&
    typeof candidate['streamOrderEvents'] === 'function'
  );
}

export function closeOrderEventStream(
  subscription: Subscription | null | undefined,
): void {
  if (subscription && !subscription.closed) {
    subscription.unsubscribe();
  }
}

// === ARCHIVO: client/src/app/orders/ports/order-events-view-model.port.ts ===
import { InjectionToken, type Signal } from '@angular/core';
import type { Observable } from 'rxjs';
import {
  hasLiveOrderConnection,
  type OrderBoardDiagnostic,
  type OrderBoardSeverity,
  type OrderBoardState,
  type OrderConnectionStatus,
} from '../domain/order-board-state.model';
import type { OrderProjection } from '../domain/order-projection.model';

export type OrderBoardNotificationKind = string;

export const ORDER_BOARD_NOTIFICATION_KINDS = [
  'snapshot',
  'order-event',
  'connection',
  'validation',
  'diagnostic',
] as const;

export interface OrderBoardNotification {
  readonly id: string;
  readonly kind: OrderBoardNotificationKind;
  readonly severity: OrderBoardSeverity;
  readonly message: string;
  readonly occurredAt: string;
  readonly orderId?: string;
  readonly eventId?: string;
}

export interface CreateOrderBoardNotificationInput {
  readonly id?: string;
  readonly kind: OrderBoardNotificationKind;
  readonly severity?: OrderBoardSeverity;
  readonly message: string;
  readonly occurredAt: string;
  readonly orderId?: string;
  readonly eventId?: string;
}

export interface OrderEventsViewModel {
  readonly state: Signal<OrderBoardState>;
  readonly notifications$: Observable<OrderBoardNotification>;
  start(): void;
  stop(): void;
}

export interface OrderEventsViewModelPort extends OrderEventsViewModel {}

export const ORDER_EVENTS_VIEW_MODEL =
  new InjectionToken<OrderEventsViewModel>('OrderEventsViewModel');

export const ORDER_EVENTS_VIEW_MODEL_PORT = ORDER_EVENTS_VIEW_MODEL;

export const OrderEventsViewModel = ORDER_EVENTS_VIEW_MODEL;
export const OrderEventsViewModelPort = ORDER_EVENTS_VIEW_MODEL;

export function createOrderBoardNotification(
  input: CreateOrderBoardNotificationInput,
): OrderBoardNotification {
  const subjectId = input.eventId ?? input.orderId ?? 'board';
  const notification: OrderBoardNotification = {
    id: input.id ?? `${input.kind}:${subjectId}:${input.occurredAt}`,
    kind: input.kind,
    severity: input.severity ?? 'info',
    message: input.message,
    occurredAt: input.occurredAt,
  };

  return {
    ...notification,
    ...(input.orderId === undefined ? {} : { orderId: input.orderId }),
    ...(input.eventId === undefined ? {} : { eventId: input.eventId }),
  };
}

export function selectOrderBoardOrders(
  state: OrderBoardState,
): readonly OrderProjection[] {
  return state.orders;
}

export function selectOrderBoardConnection(
  state: OrderBoardState,
): OrderConnectionStatus {
  return state.connectionStatus;
}

export function selectOrderBoardDiagnostic(
  state: OrderBoardState,
): OrderBoardDiagnostic | null {
  return state.lastDiagnostic;
}

export function isOrderBoardConnected(state: OrderBoardState): boolean {
  return hasLiveOrderConnection(state);
}

// === ARCHIVO: client/src/app/orders/application/order-events.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable, type Signal } from '@angular/core';
import { firstValueFrom, Subject, type Observable } from 'rxjs';
import {
  applyOrderSnapshot,
  createInitialOrderBoardState,
  upsertOrderProjection,
  withOrderBoardConnection,
  withOrderBoardDiagnostic,
  withPendingEventCount,
  type OrderBoardDiagnostic,
  type OrderBoardState,
} from '../domain/order-board-state.model';
import {
  isOrderProjection,
  type OrderProjection,
} from '../domain/order-projection.model';
import {
  validateOrderStatusEvent,
  type OrderStatusEvent,
} from '../domain/order-status-event.model';
import {
  ORDER_EVENTS_GATEWAY,
  type OrderEventsGateway,
} from '../ports/order-events-gateway.port';
import {
  createOrderBoardNotification,
  type OrderBoardNotification,
  type OrderEventsViewModel,
} from '../ports/order-events-view-model.port';

interface OrderEventsGatewayWithCallbacks extends OrderEventsGateway {
  getSnapshot?(): Promise<readonly OrderProjection[]>;
  connect?(
    onEvent: (event: OrderStatusEvent) => void,
    onError: (error: Error) => void,
  ): () => void;
}

@Injectable({ providedIn: 'root' })
export class OrderEventsService implements OrderEventsViewModel {
  private readonly stateSignal = signal<OrderBoardState>(
    createInitialOrderBoardState(),
  );
  private readonly notificationSubject =
    new Subject<OrderBoardNotification>();
  private readonly gateway: OrderEventsGatewayWithCallbacks;
  private readonly listeners = new Set<(state: OrderBoardState) => void>();

  private cancelStream: (() => void) | null = null;
  private bufferedEvents: OrderStatusEvent[] = [];
  private snapshotApplied = false;
  private streamHealthy = false;
  private started = false;
  private startPromise: Promise<void> | null = null;
  private sessionId = 0;

  readonly state: Signal<OrderBoardState>;
  readonly notifications$: Observable<OrderBoardNotification>;

  constructor(@Inject(ORDER_EVENTS_GATEWAY) gateway: OrderEventsGateway) {
    this.gateway = gateway as OrderEventsGatewayWithCallbacks;
    this.state = this.stateSignal.asReadonly();
    this.notifications$ = this.notificationSubject.asObservable();
  }

  start(): Promise<void> {
    throw new Error('TODO(reto): start');
  }

  stop(): void {
    throw new Error('TODO(reto): stop');
  }

  getState(): OrderBoardState {
    throw new Error('TODO(reto): getState');
  }

  subscribe(listener: (state: OrderBoardState) => void): () => void {
    throw new Error('TODO(reto): subscribe');
  }

  private async openStreamAndLoadSnapshot(session: number): Promise<void> {
    throw new Error('TODO(reto): openStreamAndLoadSnapshot');
  }

  private openEventStream(
    onEvent: (event: OrderStatusEvent) => void,
    onError: (error: Error) => void,
  ): () => void {
    throw new Error('TODO(reto): openEventStream');
  }

  private async loadSnapshot(): Promise<readonly OrderProjection[]> {
    throw new Error('TODO(reto): loadSnapshot');
  }

  private normalizeSnapshot(snapshot: unknown): readonly OrderProjection[] {
    throw new Error('TODO(reto): normalizeSnapshot');
  }

  private handleIncomingEvent(candidate: unknown): void {
    throw new Error('TODO(reto): handleIncomingEvent');
  }

  private applySnapshot(snapshot: readonly OrderProjection[]): void {
    throw new Error('TODO(reto): applySnapshot');
  }

  private flushBufferedEvents(): void {
    throw new Error('TODO(reto): flushBufferedEvents');
  }

  private applyEvent(event: OrderStatusEvent): void {
    throw new Error('TODO(reto): applyEvent');
  }

  private reportInvalidEvent(candidate: unknown, detail: string): void {
    throw new Error('TODO(reto): reportInvalidEvent');
  }

  private handleStreamError(error: Error): void {
    throw new Error('TODO(reto): handleStreamError');
  }

  private handleSnapshotError(error: Error): void {
    throw new Error('TODO(reto): handleSnapshotError');
  }

  private publish(next: OrderBoardState): void {
    throw new Error('TODO(reto): publish');
  }

  private emitNotification(input: {
    readonly kind: string;
    readonly severity: OrderBoardDiagnostic['severity'];
    readonly message: string;
    readonly occurredAt: string;
    readonly orderId?: string;
    readonly eventId?: string;
  }): void {
    throw new Error('TODO(reto): anonymous');
  }

  private toError(error: unknown): Error {
    throw new Error('TODO(reto): toError');
  }
}

// === ARCHIVO: client/src/app/orders/presentation/order-board/order-board.component.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  OnDestroy,
  OnInit,
  Optional,
} from '@angular/core';
import {
  createInitialOrderBoardState,
  type OrderBoardState,
  type OrderConnectionStatus,
} from '../../domain/order-board-state.model';
import type { OrderProjection } from '../../domain/order-projection.model';
import {
  ORDER_EVENTS_VIEW_MODEL,
  type OrderEventsViewModel,
} from '../../ports/order-events-view-model.port';

interface SubscribableOrderEventsViewModel extends OrderEventsViewModel {
  getState?(): OrderBoardState;
  subscribe?(listener: (state: OrderBoardState) => void): () => void;
}

@Component({
  selector: 'app-order-board',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="order-board" aria-labelledby="order-board-title">
      <header class="order-board__header">
        <h2 id="order-board-title">Estado de órdenes</h2>
        <p
          class="order-board__connection"
          [attr.data-status]="state.connectionStatus"
          role="status"
          aria-live="polite"
        >
          @switch (state.connectionStatus) {
            @case ('live') {
              En vivo
            }
            @case ('connected') {
              Conectado
            }
            @case ('connecting') {
              Conectando…
            }
            @case ('reconnecting') {
              Reconectando…
            }
            @case ('disconnected') {
              Desconectado: mostrando el último estado recibido.
            }
            @case ('error') {
              Error de conexión: mostrando el último estado recibido.
            }
            @case ('offline') {
              Sin conexión: mostrando el último estado recibido.
            }
            @default {
              Tablero sin iniciar
            }
          }
        </p>
      </header>

      @if (state.lastDiagnostic; as diagnostic) {
        <p
          class="order-board__diagnostic"
          [attr.data-severity]="diagnostic.severity"
          role="alert"
        >
          {{ diagnostic.message }}
        </p>
      }

      @if (state.pendingEventCount > 0) {
        <p class="order-board__pending" aria-live="polite">
          {{ state.pendingEventCount }} evento(s) pendientes de consolidar.
        </p>
      }

      @if (state.orders.length === 0) {
        <p class="order-board__empty">No hay órdenes para mostrar.</p>
      } @else {
        <div class="order-board__table-wrapper">
          <table class="order-board__table">
            <caption class="order-board__caption">
              Órdenes y su estado más reciente
            </caption>
            <thead>
              <tr>
                <th scope="col">Orden</th>
                <th scope="col">Estado</th>
                <th scope="col">Último evento</th>
                <th scope="col">Ocurrido</th>
              </tr>
            </thead>
            <tbody>
              @for (order of state.orders; track order.orderId) {
                <tr
                  [attr.data-order-id]="order.orderId"
                  [attr.data-status]="order.status"
                >
                  <th scope="row">{{ order.orderId }}</th>
                  <td>
                    <span class="order-board__status">{{ order.status }}</span>
                  </td>
                  <td>{{ order.lastEventId }}</td>
                  <td>
                    <time [attr.datetime]="order.lastOccurredAt">
                      {{ order.lastOccurredAt }}
                    </time>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        min-width: 320px;
        color: #172033;
        font-family: system-ui, sans-serif;
      }

      .order-board {
        display: grid;
        gap: 1rem;
        padding: 1rem;
      }

      .order-board__header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.5rem;
      }

      .order-board__connection {
        margin: 0;
        font-weight: 600;
      }

      .order-board__connection[data-status='disconnected'],
      .order-board__connection[data-status='error'] {
        color: #a11212;
      }

      .order-board__diagnostic,
      .order-board__pending,
      .order-board__empty {
        margin: 0;
        padding: 0.75rem;
        border-radius: 0.375rem;
        background: #f3f5f9;
      }

      .order-board__table-wrapper {
        overflow-x: auto;
      }

      .order-board__table {
        width: 100%;
        border-collapse: collapse;
      }

      .order-board__table th,
      .order-board__table td {
        padding: 0.625rem;
        border-bottom: 1px solid #d8deea;
        text-align: left;
        vertical-align: top;
      }

      .order-board__caption {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }

      .order-board__status {
        display: inline-block;
        padding: 0.125rem 0.5rem;
        border-radius: 999px;
        background: #e7edff;
        font-weight: 600;
      }

      @media (max-width: 480px) {
        .order-board {
          padding: 0.75rem;
        }

        .order-board__table th,
        .order-board__table td {
          padding: 0.5rem;
        }
      }
    `,
  ],
})
export class OrderBoardComponent implements OnInit, OnDestroy {
  private readonly viewModel: SubscribableOrderEventsViewModel;
  private unsubscribe: (() => void) | null = null;
  private notificationsSubscription: { unsubscribe(): void } | null = null;
  private started = false;

  protected state: OrderBoardState = createInitialOrderBoardState();

  constructor(
    @Inject(ORDER_EVENTS_VIEW_MODEL) viewModel: OrderEventsViewModel,
    @Optional()
    private readonly changeDetector: ChangeDetectorRef | null = null,
  ) {
    this.viewModel = viewModel as SubscribableOrderEventsViewModel;
  }

  ngOnInit(): void {
    this.viewModel.start();
    this.started = true;
    this.renderState(this.readState());

    if (typeof this.viewModel.subscribe === 'function') {
      const unsubscribe = this.viewModel.subscribe((state) =>
        this.renderState(state),
      );
      this.unsubscribe =
        typeof unsubscribe === 'function' ? unsubscribe : null;
      return;
    }

    const notifications = this.viewModel.notifications$;

    if (notifications && typeof notifications.subscribe === 'function') {
      this.notificationsSubscription = notifications.subscribe(() => {
        this.renderState(this.readState());
      });
    }

    this.changeDetector?.markForCheck();
  }

  ngOnDestroy(): void {
    throw new Error('TODO(reto): ngOnDestroy');
  }

  get orders(): readonly OrderProjection[] {
    return this.state.orders;
  }

  get connectionStatus(): OrderConnectionStatus {
    return this.state.connectionStatus;
  }

  get hasOrders(): boolean {
    return this.state.orders.length > 0;
  }

  get isDisconnected(): boolean {
    return this.state.connectionStatus === 'disconnected';
  }

  private readState(): OrderBoardState {
    throw new Error('TODO(reto): readState');
  }

  private renderState(state: OrderBoardState): void {
    throw new Error('TODO(reto): renderState');
  }
}

// === ARCHIVO: client/src/app/orders/infrastructure/browser-order-events.gateway.ts ===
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

// === ARCHIVO: client/src/app/orders/infrastructure/order-events-endpoint.settings.ts ===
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

// === ARCHIVO: client/src/app/orders/infrastructure/order-events-gateway.error.ts ===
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

// === ARCHIVO: client/src/app/orders/infrastructure/event-source.factory.ts ===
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

// === ARCHIVO: client/src/app/orders/order-events.providers.ts ===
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

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  kafka:
    image: "apache/kafka:3.8.0"
    ports:
      - "127.0.0.1:9092:9092"
    environment:
      KAFKA_NODE_ID: "1"
      KAFKA_PROCESS_ROLES: "broker,controller"
      KAFKA_LISTENERS: "PLAINTEXT://:9092,CONTROLLER://:9093"
      KAFKA_ADVERTISED_LISTENERS: "PLAINTEXT://localhost:9092"
      KAFKA_CONTROLLER_LISTENER_NAMES: "CONTROLLER"
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: "CONTROLLER:PLAINTEXT,PLAINTEXT:PLAINTEXT"
      KAFKA_CONTROLLER_QUORUM_VOTERS: "1@localhost:9093"
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: "1"
      KAFKA_TRANSACTION_STATE_LOG_REPLICATION_FACTOR: "1"
      KAFKA_TRANSACTION_STATE_LOG_MIN_ISR: "1"
      KAFKA_GROUP_INITIAL_REBALANCE_DELAY_MS: "0"
    healthcheck:
      test: ["CMD-SHELL","/opt/kafka/bin/kafka-broker-api-versions.sh --bootstrap-server localhost:9092 > /dev/null 2>&1"]
      interval: 15s
      timeout: 10s
      retries: 10
      start_period: 30s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| Apache Kafka (KRaft, un nodo) | `apache/kafka:3.8.0` | 9092 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/kafka/create-topics.sh ===
#!/usr/bin/env bash
# Crea los topics en Kafka local (idempotente). Ejecutar con el compose levantado y healthy.
set -euo pipefail

docker compose exec -T kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --create --if-not-exists --topic app-events --partitions 1 --replication-factor 1

```
