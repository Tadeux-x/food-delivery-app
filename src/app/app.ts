import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importação do Serviço
import { StoreService } from './store.service';

// Importação dos Componentes
// Certifique-se de que os arquivos existem nestas pastas
import { HomeComponent } from './components/home/home';
import { DetailsComponent } from './components/details/details';
import { CartComponent } from './components/cart/cart';
import { OrdersComponent } from './components/orders/orders';
import { FavoritesComponent } from './components/favorites/favorites';
import { NotificationComponent } from './components/notification/notification';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav';

@Component({
  selector: 'app-root',
  standalone: true,
  // Aqui adicionamos todos os componentes que usamos no HTML
  imports: [
    CommonModule,
    HomeComponent,
    DetailsComponent,
    CartComponent,
    OrdersComponent,
    FavoritesComponent,
    NotificationComponent,
    BottomNavComponent
  ],
  template: `
    <main class="font-sans antialiased text-gray-900 bg-gray-200 h-screen w-full overflow-hidden relative selection:bg-purple-100">
      <div class="max-w-md mx-auto h-full bg-white shadow-2xl overflow-y-auto relative custom-scroll">
        
        <!-- Notificação Global -->
        <app-notification></app-notification>

        <!-- Roteamento Manual via Store -->
        @switch (store.currentView()) {
            @case ('home') { <app-home></app-home> }
            @case ('details') { <app-details></app-details> }
            @case ('cart') { <app-cart></app-cart> }
            @case ('cart-details') { <app-details></app-details> }
            @case ('orders') { <app-orders></app-orders> }
            @case ('favorites') { <app-favorites></app-favorites> }
        }
        
        <!-- Menu Inferior (Escondido nas telas de detalhe) -->
        @if (store.currentView() !== 'details' && store.currentView() !== 'cart-details') {
            <app-bottom-nav></app-bottom-nav>
        }
      </div>
    </main>
  `,
  styles: [`
    /* Utilitário para simular app mobile */
    .custom-scroll::-webkit-scrollbar { width: 0px; }
    :host { display: block; height: 100vh; }
  `]
})
export class AppComponent {
  store = inject(StoreService);
}