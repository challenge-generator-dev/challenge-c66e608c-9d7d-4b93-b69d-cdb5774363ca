# Implementación de servidor para publicar y consumir eventos de Kafka

El sistema debe publicar y consumir eventos en un topic Kafka y mostrarlos en tiempo real. El objetivo es implementar la lógica de negocio y la API en el servidor para que la interfaz de usuario pueda mostrar los eventos en vivo.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Consumo de eventos en tiempo real con Kafka |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial del servidor

**Objetivo:** Configurar el servidor para conectarse a Kafka y publicar eventos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el servidor para que se conecte a un topic Kafka.
- Implementa la funcionalidad para publicar eventos en el topic Kafka.

**Entregable:** Servidor configurado para conectarse a Kafka y publicar eventos.

<details>
<summary>Pistas de conocimiento</summary>

- Revisa la documentación de Kafka para entender cómo configurar el productor.
- Considera los posibles errores de conexión y cómo manejarlos.

</details>

### Fase 2: Consumo de eventos desde Kafka

**Objetivo:** Implementar la funcionalidad para consumir eventos desde Kafka y procesarlos en el servidor.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la funcionalidad para consumir eventos desde el topic Kafka.
- Procesa los eventos recibidos y prepara la información para ser mostrada en la interfaz de usuario.

**Entregable:** Servidor capaz de consumir eventos desde Kafka y procesarlos.

<details>
<summary>Pistas de conocimiento</summary>

- Revisa la documentación de Kafka para entender cómo configurar el consumidor.
- Considera los posibles errores al consumir eventos y cómo manejarlos.

</details>

### Fase 3: Exposición de eventos al cliente

**Objetivo:** Exponer los eventos procesados al cliente para que sean mostrados en la interfaz de usuario.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa una API en el servidor para exponer los eventos procesados.
- Asegúrate de que la API sea segura y eficiente.

**Entregable:** API en el servidor para exponer los eventos procesados.

<details>
<summary>Pistas de conocimiento</summary>

- Revisa las mejores prácticas para diseñar APIs seguras y eficientes.
- Considera el uso de autenticación y autorización para proteger la API.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es Kafka y cómo se usa para publicar y consumir eventos?
- **paraQueSirve**: ¿Para qué sirve publicar y consumir eventos en Kafka en este contexto?
- **comoSeUsa**: ¿Cómo se configura y usa Kafka para publicar y consumir eventos en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes al publicar y consumir eventos en Kafka y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de la API para exponer los eventos procesados?

## Criterios de Evaluacion

- Configuración del servidor para conectarse a Kafka y publicar eventos.
- Consumo de eventos desde Kafka y procesamiento en el servidor.
- Exposición de eventos procesados al cliente a través de una API segura y eficiente.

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

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
