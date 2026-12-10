# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de servidor para publicar y consumir eventos de Kafka**.

| | |
|---|---|
| Tema | Consumo de eventos en tiempo real con Kafka |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript / NestJS 10 con KafkaJS y adaptadores REST/SSE |
| Patron arquitectonico | arquitectura hexagonal modular por feature, con dominio y puertos en el núcleo, casos de uso de publicación/proyección y adaptadores Kafka, REST y SSE |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- @types/supertest 7.2.1
- class-transformer 0.5.1
- class-validator 0.15.1
- express 5.3.0
- kafkajs 2.2.4
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial del servidor**: Servidor configurado para conectarse a Kafka y publicar eventos.
- **Fase 2 — Consumo de eventos desde Kafka**: Servidor capaz de consumir eventos desde Kafka y procesarlos.
- **Fase 3 — Exposición de eventos al cliente**: API en el servidor para exponer los eventos procesados.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/orders/application/order-event-publisher.service.ts` — La pieza p1 (validación y construcción de eventos de dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/kafka/kafka-event-producer.adapter.ts` — La pieza p2 (publicación confiable de mensajes en Kafka, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/kafka/kafka-order-event-consumer.adapter.ts` — La pieza p3 (consumo, deserialización y entrega de mensajes Kafka, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/application/order-event-projection.service.ts` — La pieza p4 (proyección idempotente y ordenada de eventos, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/presentation/http/order-events.controller.ts` — La pieza p5 (exposición HTTP y transmisión SSE de eventos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/orders/infrastructure/kafka/kafkajs-producer.client.ts` — absorbida: fuga de la pieza p2
- [ ] `api/src/orders/infrastructure/kafka/kafkajs-consumer.client.ts` — absorbida: fuga de la pieza p2
- [ ] `client/src/app/orders/application/order-events.service.ts` — La pieza p6 (sincronización de instantánea y flujo en vivo en Angular, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/app/orders/presentation/order-board/order-board.component.ts` — La pieza p7 (renderizado reactivo del estado de órdenes, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/app/orders/infrastructure/browser-order-events.gateway.ts` — La pieza p8 (integración del cliente Angular con HTTP y SSE, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial del servidor | validación y construcción de eventos de dominio | `api/src/orders/application/order-event-publisher.service.ts:OrderEventPublisher` | Un cambio de estado válido produce un mensaje en el topic configurado, con orderId como clave y el evento serializado.; Los comandos inválidos y los fallos de conexión o envío se rechazan con errores observables y sin confirmar publicaciones inexistentes. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial del servidor | publicación confiable de mensajes en Kafka | `api/src/orders/infrastructure/kafka/kafka-event-producer.adapter.ts:KafkaEventProducer` | Un cambio de estado válido produce un mensaje en el topic configurado, con orderId como clave y el evento serializado.; Los comandos inválidos y los fallos de conexión o envío se rechazan con errores observables y sin confirmar publicaciones inexistentes. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Consumo de eventos desde Kafka | consumo, deserialización y entrega de mensajes Kafka | — | Cada mensaje válido actualiza la proyección de su orden y notifica el cambio una sola vez.; Los mensajes malformados, incompletos, duplicados o fuera de orden no corrompen el estado ni generan notificaciones indebidas. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Consumo de eventos desde Kafka | proyección idempotente y ordenada de eventos | `api/src/orders/application/order-event-projection.service.ts:OrderEventProjectionService` | Cada mensaje válido actualiza la proyección de su orden y notifica el cambio una sola vez.; Los mensajes malformados, incompletos, duplicados o fuera de orden no corrompen el estado ni generan notificaciones indebidas. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Exposición de eventos al cliente | exposición HTTP y transmisión SSE de eventos | `api/src/orders/presentation/http/order-events.controller.ts:OrderEventsController` | La API entrega la instantánea de órdenes y transmite por SSE cada cambio procesado, liberando la suscripción al desconectarse el cliente.; La aplicación Angular sincroniza la instantánea con el flujo en vivo sin perder eventos recibidos durante la carga.; La interfaz muestra altas, cambios de estado, ausencia de órdenes y desconexión sin recargar la página.; Los fallos de consulta, transporte y parseo se comunican sin exponer detalles internos ni reemplazar el último estado válido por datos vacíos. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Exposición de eventos al cliente | sincronización de instantánea y flujo en vivo en Angular | `client/src/app/orders/application/order-events.service.ts:OrderEventsService` | La API entrega la instantánea de órdenes y transmite por SSE cada cambio procesado, liberando la suscripción al desconectarse el cliente.; La aplicación Angular sincroniza la instantánea con el flujo en vivo sin perder eventos recibidos durante la carga.; La interfaz muestra altas, cambios de estado, ausencia de órdenes y desconexión sin recargar la página.; Los fallos de consulta, transporte y parseo se comunican sin exponer detalles internos ni reemplazar el último estado válido por datos vacíos. | — | — |
| f3 — Exposición de eventos al cliente | renderizado reactivo del estado de órdenes | `client/src/app/orders/presentation/order-board/order-board.component.ts:OrderBoardComponent` | La API entrega la instantánea de órdenes y transmite por SSE cada cambio procesado, liberando la suscripción al desconectarse el cliente.; La aplicación Angular sincroniza la instantánea con el flujo en vivo sin perder eventos recibidos durante la carga.; La interfaz muestra altas, cambios de estado, ausencia de órdenes y desconexión sin recargar la página.; Los fallos de consulta, transporte y parseo se comunican sin exponer detalles internos ni reemplazar el último estado válido por datos vacíos. | — | — |
| f3 — Exposición de eventos al cliente | integración del cliente Angular con HTTP y SSE | `client/src/app/orders/infrastructure/browser-order-events.gateway.ts:BrowserOrderEventsGateway` | La API entrega la instantánea de órdenes y transmite por SSE cada cambio procesado, liberando la suscripción al desconectarse el cliente.; La aplicación Angular sincroniza la instantánea con el flujo en vivo sin perder eventos recibidos durante la carga.; La interfaz muestra altas, cambios de estado, ausencia de órdenes y desconexión sin recargar la página.; Los fallos de consulta, transporte y parseo se comunican sin exponer detalles internos ni reemplazar el último estado válido por datos vacíos. | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (53)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/orders/domain/order-status.catalog.ts`
- `api/src/orders/domain/publish-order-status.command.ts`
- `api/src/orders/domain/order-status-event.model.ts`
- `api/src/orders/domain/order-projection.model.ts`
- `api/src/orders/domain/kafka-message-metadata.model.ts`
- `api/src/orders/domain/kafka-connection-settings.model.ts`
- `api/src/orders/application/order-event-publisher.service.ts`
- `api/src/orders/infrastructure/kafka/kafka-event-producer.adapter.ts`
- `api/src/orders/infrastructure/kafka/kafka-order-event-consumer.adapter.ts`
- `api/src/orders/application/order-event-projection.service.ts`
- `api/src/orders/presentation/http/order-events.controller.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/orders/domain/kafka-publish-error.model.ts`
- `api/src/orders/ports/order-status-event-sink.port.ts`
- `api/src/orders/ports/kafka-producer-client.port.ts`
- `api/src/orders/infrastructure/kafka/kafkajs-producer.client.ts`
- `api/src/orders/presentation/http/order-events-ingestion.controller.ts`
- `api/src/orders/ports/order-event-handler.port.ts`
- `api/src/orders/ports/order-events-query.port.ts`
- `api/src/orders/ports/kafka-consumer-client.port.ts`
- `api/src/orders/infrastructure/kafka/kafkajs-consumer.client.ts`
- `api/src/orders/presentation/sse/sse-stream.model.ts`
- `api/src/orders/presentation/sse/express-sse-stream.ts`
- `api/src/main.ts`
- `api/src/app.module.ts`
- `client/src/app/app.component.ts`
- `client/package.json`
- `client/angular.json`
- `client/tsconfig.json`
- `client/tsconfig.app.json`
- `client/src/index.html`
- `client/src/styles.css`
- `client/src/main.ts`
- `client/src/app/app.config.ts`
- `client/src/app/orders/domain/order-status-event.model.ts`
- `client/src/app/orders/domain/order-projection.model.ts`
- `client/src/app/orders/domain/order-board-state.model.ts`
- `client/src/app/orders/ports/order-events-gateway.port.ts`
- `client/src/app/orders/ports/order-events-view-model.port.ts`
- `client/src/app/orders/application/order-events.service.ts`
- `client/src/app/orders/presentation/order-board/order-board.component.ts`
- `client/src/app/orders/infrastructure/browser-order-events.gateway.ts`
- `client/src/app/orders/infrastructure/order-events-endpoint.settings.ts`
- `client/src/app/orders/infrastructure/order-events-gateway.error.ts`
- `client/src/app/orders/infrastructure/event-source.factory.ts`
- `client/src/app/orders/order-events.providers.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/kafka/create-topics.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src` (presente)
- `api/src/orders` (presente)
- `api/src/orders/domain` (presente)
- `api/src/orders/ports` (presente)
- `api/src/orders/application` (presente)
- `api/src/orders/infrastructure` (presente)
- `api/src/orders/infrastructure/kafka` (presente)
- `api/src/orders/presentation` (presente)
- `api/src/orders/presentation/http` (presente)
- `api/src/orders/presentation/sse` (presente)
- `client` (presente)
- `client/src/app` (presente)
- `client/src/app/orders` (presente)
- `client/src/app/orders/domain` (presente)
- `client/src/app/orders/ports` (presente)
- `client/src/app/orders/application` (presente)
- `client/src/app/orders/infrastructure` (presente)
- `client/src/app/orders/presentation` (presente)
- `client/src/app/orders/presentation/order-board` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **arquitectura hexagonal modular por feature, con dominio y puertos en el núcleo, casos de uso de publicación/proyección y adaptadores Kafka, REST y SSE**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología Angular, Advanced L2
- Brecha que el reto ataca: Publicar y consumir eventos en un topic Kafka y mostrarlos en tiempo real
- Mision: Mostrar en vivo el estado de las ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
