import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { StoreService } from '../../store.service';

// 5. VIEW: DETAILS
export @Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (dish) {
    <div class="min-h-screen bg-white pb-24 relative animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      <!-- Header Fundo (Cartoon Style) -->
      <div class="h-80 w-full bg-cover bg-center relative" 
           style="background-image: url('https://img.freepik.com/free-photo/3d-delivery-boy-riding-scooter-with-parcel-box_1024-2096.jpg?w=1000'); background-position: center 30%;">
         <div class="absolute top-0 left-0 right-0 p-4 flex justify-between items-center pt-8 z-20">
            <button (click)="goBack()" class="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-white hover:bg-white transition shadow-sm group">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-gray-800"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button (click)="store.toggleFavorite(dish.id)" class="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center transition shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                    [attr.fill]="dish.isFavorite ? '#F43F5E' : 'none'" 
                    [attr.stroke]="dish.isFavorite ? '#F43F5E' : 'currentColor'"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                    class="w-5 h-5 transition-transform duration-200"
                    [class.text-gray-800]="!dish.isFavorite"
                    [class.scale-110]="dish.isFavorite">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
            </button>
        </div>
      </div>

      <!-- White Card Content -->
      <div class="relative bg-white rounded-t-[3rem] -mt-12 px-6 pb-8 pt-0 z-10 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] min-h-[500px]">
        
        <!-- Dish Image -->
        <div class="relative -top-20 mb-[-60px] flex justify-center">
            <img [src]="dish.image" class="w-48 h-48 object-cover rounded-full shadow-2xl border-4 border-white" alt="{{dish.name}}" onerror="this.src='https://placehold.co/400x300?text=Food'">
        </div>

        <!-- Content -->
        <div class="pt-4">
            <h1 class="text-2xl font-bold text-gray-800 text-center mb-2 leading-tight px-4">{{dish.name}}</h1>
            
            <div class="flex justify-center gap-3 mb-8">
                <div class="bg-black text-white px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    <span>{{dish.time}}</span>
                </div>
                <div class="bg-black text-white px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span>{{dish.rating}}</span>
                </div>
            </div>

            <div class="mb-8">
                <span class="text-sm text-gray-500 mr-1 align-top">R$</span>
                <span class="text-5xl font-bold text-gray-900 tracking-tight">{{ formatPrice(dish.price) }}</span>
                <span class="text-2xl font-bold text-gray-900">,{{(dish.price % 1).toFixed(2).split('.')[1]}}</span>
            </div>

            <div class="mb-6">
                <h3 class="font-bold text-gray-800 mb-2 text-sm">Descrição</h3>
                <p class="text-gray-500 text-sm leading-relaxed">{{dish.description}}</p>
            </div>

            @if (dish.ingredients && dish.ingredients.length) {
                <div class="mb-8">
                    <h3 class="font-bold text-gray-800 mb-2 text-sm">Ingredientes</h3>
                    <ul class="text-gray-500 text-sm space-y-1.5">
                        @for (ing of dish.ingredients; track ing) {
                            <li class="flex items-start gap-2">
                                <div class="w-1.5 h-1.5 bg-gray-300 rounded-full mt-1.5 shrink-0"></div>
                                <span>{{ing}}</span>
                            </li>
                        }
                    </ul>
                </div>
            }

            <!-- Actions Row -->
            <div class="flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
                <div class="flex items-center bg-white border border-gray-200 rounded-xl h-12 shadow-sm w-32 shrink-0">
                    <button (click)="decrement()" class="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                    <span class="flex-1 text-center font-bold text-gray-800 text-lg">{{qty}}</span>
                    <button (click)="increment()" class="w-10 h-full flex items-center justify-center text-gray-500 hover:text-gray-800">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                </div>

                <div class="flex flex-col items-end flex-1 min-w-0">
                    <span class="text-xs text-gray-400 font-medium">Total</span>
                    <span class="text-2xl font-bold text-[#8B5CF6]">R$ {{ formatPrice(dish.price * qty) }},{{ (dish.price * qty % 1).toFixed(2).split('.')[1] }}</span>
                </div>
            </div>

            @if (isCartMode) {
                <button (click)="removeFromCart()" class="w-full mt-6 bg-white border-2 border-[#F43F5E] text-[#F43F5E] font-bold h-14 rounded-2xl shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2 text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                    Remover do carrinho
                </button>
            } @else {
                <button (click)="addToCart()" class="w-full mt-6 bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold h-14 rounded-2xl shadow-xl shadow-indigo-200 active:scale-95 transition-transform flex items-center justify-center gap-2 text-lg">
                    <div class="bg-white/20 p-1 rounded-full">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </div>
                    Adicionar ao carrinho
                </button>
            }
        </div>
      </div>
    </div>
    }
  `
})
class DetailsComponent implements OnInit {
  store = inject(StoreService);
  dish = this.store.selectedDish();
  qty = 1;
  isCartMode = false;

  ngOnInit() {
    this.isCartMode = this.store.currentView() === 'cart-details';
    if (this.isCartMode && this.dish) {
        const cartItem = this.store.cart().find((i: { id: any; }) => i.id === this.dish?.id);
        if (cartItem) {
            this.qty = cartItem.quantity;
        }
    }
  }

  formatPrice(value: number): string {
    return Math.floor(value).toString();
  }

  increment() { 
    this.qty++; 
    if (this.isCartMode && this.dish) {
        this.store.setCartQuantity(this.dish.id, this.qty);
    }
  }

  decrement() { 
    if (this.qty > 1) {
        this.qty--; 
        if (this.isCartMode && this.dish) {
            this.store.setCartQuantity(this.dish.id, this.qty);
        }
    }
  }

  goBack() {
    if (this.isCartMode) {
        this.store.currentView.set('cart');
    } else {
        this.store.currentView.set('home');
    }
  }

  addToCart() {
    if (this.dish) {
        this.store.addToCart(this.dish, this.qty);
        this.store.currentView.set('cart');
    }
  }

  removeFromCart() {
    if (this.dish) {
        this.store.removeFromCart(this.dish.id);
        this.store.currentView.set('cart');
    }
  }
}