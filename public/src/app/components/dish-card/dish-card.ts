import { Component, inject, Input } from '@angular/core';
import { StoreService, Dish} from '../../store.service';
import { CommonModule } from '@angular/common';

// 1. DISH CARD
@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div (click)="onClick()" class="bg-white rounded-2xl p-3 shadow-sm active:scale-95 transition-transform duration-200 cursor-pointer h-full flex flex-col relative overflow-hidden group">
      
      <!-- Imagem -->
      <div class="relative h-32 w-full mb-3 rounded-xl overflow-hidden">
        <img [src]="dish.image" class="object-cover w-full h-full" alt="{{dish.name}}" onerror="this.src='https://placehold.co/400x300?text=Food'">
        
        <!-- Rating (Top Left) -->
        <div class="absolute top-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1 z-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3 text-yellow-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span class="text-[10px] text-white font-medium">{{dish.rating}}</span>
        </div>

        <!-- Heart (Top Right) -->
        <div class="absolute top-2 right-2 z-20">
             <button (click)="onFavoriteClick($event)" class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/20 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                    [attr.fill]="dish.isFavorite ? '#F43F5E' : 'none'" 
                    [attr.stroke]="dish.isFavorite ? '#F43F5E' : 'white'" 
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                    class="w-6 h-6 drop-shadow-md transition-all duration-300 transform"
                    [class.scale-110]="dish.isFavorite">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
             </button>
        </div>
      </div>

      <!-- Info -->
      <div class="flex flex-col flex-1">
        
        <!-- Preço e Desconto -->
        <div class="mb-1">
            <span class="text-xl font-bold text-gray-900 leading-tight">R$ {{dish.price | number:'1.2-2'}}</span>
            @if (dish.discount && dish.originalPrice) {
                <div class="flex items-center gap-2 mt-0.5">
                    <span class="text-xs text-gray-400 line-through font-medium">R$ {{dish.originalPrice | number:'1.2-2'}}</span>
                    <span class="bg-[#34D399] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">{{dish.discount}}%</span>
                </div>
            }
        </div>

        <!-- Nome do Prato -->
        <h3 class="font-bold text-gray-800 text-sm leading-tight line-clamp-2 mb-3">{{dish.name}}</h3>
        
        <!-- Rodapé: Tempo -->
        <div class="mt-auto flex items-center justify-between">
            <div class="flex items-center gap-1 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span class="text-[10px] font-medium">{{dish.time}}</span>
            </div>
        </div>
      </div>
    </div>
  `
})
export class DishCardComponent {
  @Input({ required: true }) dish!: Dish ;
  store = inject(StoreService);
  
  onClick() {
    this.store.navigateToDetails(this.dish);
  }

  onFavoriteClick(event: Event) {
    event.stopPropagation();
    this.store.toggleFavorite(this.dish.id);
  }
}
