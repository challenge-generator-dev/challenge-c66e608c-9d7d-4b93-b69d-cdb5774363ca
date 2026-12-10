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