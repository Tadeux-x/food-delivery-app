import { Component, inject } from '@angular/core';
import { StoreService } from '../../store.service';
import { CommonModule } from '@angular/common';

// 6. VIEW: CART
export @Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-[#F3F4F6] pb-32">
        <header class="bg-[#F3F4F6] p-4 pt-6 flex items-center gap-4 sticky top-0 z-20">
            <button (click)="store.currentView.set('home')" class="w-8 h-8 flex items-center justify-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <h1 class="text-xl font-bold text-gray-800">Novo Pedido</h1>
        </header>

        <div class="px-4 mt-2 space-y-4">
            @if (store.cart().length === 0) {
                <div class="flex flex-col items-center justify-center py-20 opacity-50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-16 h-16 text-gray-400 mb-4"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    <p>Seu carrinho está vazio</p>
                </div>
            }

            @for (item of store.cart(); track item.id) {
                <div (click)="store.navigateToCartDetails(item)" class="bg-white rounded-2xl p-4 flex gap-4 shadow-sm items-center cursor-pointer active:scale-95 transition-transform">
                    <img [src]="item.image" class="w-16 h-16 rounded-full object-cover flex-shrink-0 bg-gray-100">
                    
                    <div class="flex-1 min-w-0">
                        <h3 class="font-bold text-gray-800 text-sm mb-1 truncate">{{item.name}}</h3>
                        <p class="text-gray-500 text-xs mb-2">R$ {{item.price | number:'1.2-2'}} unidade</p>
                        <span class="text-[#8B5CF6] font-bold text-sm">R$ {{item.price * item.quantity | number:'1.2-2'}}</span>
                    </div>

                    <div class="flex flex-col items-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-100" (click)="$event.stopPropagation()">
                        <button (click)="store.updateQuantity(item.id, 1)" class="w-6 h-6 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-md transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                        </button>
                        <span class="text-sm font-bold w-6 text-center">{{item.quantity}}</span>
                        @if (item.quantity === 1) {
                             <button (click)="store.removeFromCart(item.id)" class="w-6 h-6 flex items-center justify-center text-red-500 hover:bg-white hover:shadow-sm rounded-md transition">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                            </button>
                        } @else {
                            <button (click)="store.updateQuantity(item.id, -1)" class="w-6 h-6 flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm rounded-md transition">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                        }
                    </div>
                </div>
            }

            @if (store.cart().length > 0) {
                <div class="bg-[#F43F5E] text-white rounded-full py-2 px-6 w-max mx-auto text-sm font-medium shadow-md flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    {{store.cartCount()}} itens no carrinho
                </div>
            }
        </div>

        @if (store.cart().length > 0) {
            <div class="fixed bottom-[80px] left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-6 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                <div class="flex items-center justify-between mb-6">
                    <div class="bg-black text-white px-4 py-3 rounded-lg flex flex-col justify-center min-w-[120px]">
                        <div class="flex items-center gap-1 text-xs text-gray-300 mb-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
                            Taxa de Entrega
                        </div>
                        <span class="font-bold">R$ {{store.deliveryFee() | number:'1.2-2'}}</span>
                    </div>

                    <div class="text-right">
                        <span class="text-gray-400 text-sm block">Total</span>
                        <span class="text-3xl font-bold text-[#8B5CF6] tracking-tight">R$ {{store.cartTotal() | number:'1.2-2'}}</span>
                    </div>
                </div>

                <button (click)="store.placeOrder()" class="w-full bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold h-14 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 transition-all active:scale-95">
                    <div class="bg-white/20 p-1.5 rounded-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
                    </div>
                    Realizar Pagamento
                </button>
            </div>
        }
    </div>
  `
})
class CartComponent {
  store = inject(StoreService);
}
