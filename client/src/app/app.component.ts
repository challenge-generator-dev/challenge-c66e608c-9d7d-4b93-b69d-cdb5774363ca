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