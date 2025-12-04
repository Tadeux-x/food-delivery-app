import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { StoreService, } from '../../store.service';
import { DishCardComponent } from '../dish-card/dish-card';
// 4. VIEW: FAVORITES
@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, DishCardComponent],
  template: `
    <div class="pb-24 pt-4 px-4 bg-[#F9FAFB] min-h-screen">
      <header class="flex items-center gap-4 mb-6 pt-4">
         <h1 class="text-2xl font-bold text-gray-800">Favoritos</h1>
      </header>
      @if (store.favoriteDishes().length === 0) {
        <div class="flex flex-col items-center justify-center h-[60vh] text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="mb-4"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            <p>Você ainda não tem favoritos.</p>
        </div>
      } @else {
        <div class="grid grid-cols-2 gap-4">
            @for (dish of store.favoriteDishes(); track dish.id) {
                <app-dish-card [dish]="dish"></app-dish-card>
            }
        </div>
      }
    </div>
  `
})
export class FavoritesComponent {
  store = inject(StoreService);
}