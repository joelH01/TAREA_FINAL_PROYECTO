import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="container">
      <h1>Prueba de API</h1>
      <button (click)="cargar()">Llamar /api/saludo</button>

      <section class="resultado" *ngIf="respuesta() as r">
        <h2>Respuesta:</h2>
        <pre>{{ r }}</pre>
      </section>

      <section class="error" *ngIf="error() as e">
        <h2>Error:</h2>
        <pre>{{ e }}</pre>
      </section>
    </main>
  `,
  styles: [`
    .container { max-width: 720px; margin: 2rem auto; font-family: system-ui, sans-serif; }
    button { padding: .6rem 1rem; border-radius: .5rem; border: 1px solid #ccc; cursor: pointer; }
    .resultado, .error { margin-top: 1rem; padding: 1rem; background: #f7f7f7; border-radius: .5rem; }
  `]
})
export class AppComponent {
  respuesta = signal<string | null>(null);
  error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  cargar() {
    this.respuesta.set(null);
    this.error.set(null);
    // Usamos el proxy: llamamos a /api/saludo en vez de localhost:5000
    this.http.get('/api/saludo', { responseType: 'text' })
      .subscribe({
        next: txt => this.respuesta.set(txt),
        error: err => this.error.set(err?.message ?? 'Error desconocido')
      });
  }
}