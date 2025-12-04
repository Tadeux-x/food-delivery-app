import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../store.service';
import { DishCardComponent } from '../dish-card/dish-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, DishCardComponent, FormsModule],
  template: `
    <div class="pb-24 bg-[#F9FAFB] min-h-screen">
      <!-- Header -->
      <header class="h-44 relative -mx-0 mb-6 bg-cover bg-center rounded-b-[2.5rem] overflow-hidden shadow-md" 
              style="background-image: url('https://img.freepik.com/free-photo/3d-delivery-boy-riding-scooter-with-parcel-box_1024-2096.jpg?w=1000'); background-position: center 30%;">
         <div class="absolute inset-0 bg-black/10"></div>
         <div class="absolute inset-0 flex items-center px-4 z-10 mt-4">
             <div class="flex-1 bg-white rounded-full shadow-xl flex items-center px-4 py-3 mr-3 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-gray-400 mr-2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input type="text" placeholder="Procurar" [ngModel]="searchTerm()" (ngModelChange)="searchTerm.set($event)" class="bg-transparent border-none outline-none text-sm w-full placeholder-gray-500 text-gray-800">
             </div>
             <div class="w-12 h-12 rounded-full bg-white border-2 border-white shadow-xl overflow-hidden shrink-0">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" class="w-full h-full object-cover">
             </div>
         </div>
      </header>

      <!-- Filters -->
      <div class="flex gap-6 overflow-x-auto pb-2 hide-scrollbar mb-6 px-4">
        @for (cat of categories; track cat) {
          <button (click)="selectedCategory.set(cat)" 
            class="whitespace-nowrap text-sm font-medium transition-all pb-2 border-b-2"
            [ngClass]="selectedCategory() === cat ? 'text-[#8B5CF6] border-[#8B5CF6]' : 'text-gray-400 border-transparent hover:text-gray-600'">
            {{cat}}
          </button>
        }
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-2 gap-4 px-4">
        @for (dish of filteredDishes(); track dish.id) {
            <app-dish-card [dish]="dish"></app-dish-card>
        }
      </div>
    </div>
  `,
  styles: [`
    .hide-scrollbar::-webkit-scrollbar { display: none; }
    .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `]
})
export class HomeComponent {
  store = inject(StoreService);
  searchTerm = signal('');
  selectedCategory = signal('Todos');
  categories = ['Todos', 'Pratos', 'Massas', 'Pizzas', 'Sobremesas'];

  filteredDishes = computed(() => {
    let list = this.store.dishes();
    const currentCategory = this.selectedCategory();
    const currentSearch = this.searchTerm().toLowerCase();

    if (currentCategory !== 'Todos') {
      list = list.filter(d => d.category === currentCategory);
    }
    if (currentSearch) {
      list = list.filter(d => d.name.toLowerCase().includes(currentSearch));
    }
    return list;
  });
}