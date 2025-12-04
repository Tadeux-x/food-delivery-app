import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { StoreService } from '../../store.service';

export @Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#8B5CF6] rounded-t-[2rem] px-6 py-3 flex justify-between items-center z-50 pb-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
      <!-- Home -->
      <button (click)="store.currentView.set('home')" 
        class="w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300"
        [ngClass]="store.currentView() === 'home' ? 'bg-white text-[#8B5CF6] shadow-lg transform -translate-y-1' : 'text-white hover:bg-white/10'">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      </button>
      
      <!-- Orders -->
      <button (click)="store.currentView.set('orders')" 
        class="w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300"
        [ngClass]="store.currentView() === 'orders' ? 'bg-white text-[#8B5CF6] shadow-lg transform -translate-y-1' : 'text-white hover:bg-white/10'">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
      </button>

      <!-- Heart -->
      <button (click)="store.currentView.set('favorites')"
        class="w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300"
        [ngClass]="store.currentView() === 'favorites' ? 'bg-white text-[#8B5CF6] shadow-lg transform -translate-y-1' : 'text-white hover:bg-white/10'">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
      </button>

      <!-- Cart -->
      <button (click)="store.currentView.set('cart')" class="bg-[#F43F5E] hover:bg-[#e11d48] text-white pl-4 pr-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg active:scale-95 transition-all duration-200">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
        <span class="font-bold text-sm">{{store.cartCount()}}</span>
      </button>
    </nav>
  `
})

class BottomNavComponent {
  store = inject(StoreService);
}


