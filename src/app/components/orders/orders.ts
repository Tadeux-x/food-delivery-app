import { CommonModule, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { StoreService } from '../../store.service';

// 7. VIEW: ORDERS
export @Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="min-h-screen bg-[#F3F4F6] pb-24">
         <!-- Header -->
        <header class="bg-white p-4 pt-6 pb-2">
             <div class="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-3 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-gray-400 mr-2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input type="text" placeholder="Procurar" class="bg-transparent border-none outline-none text-sm w-full">
            </div>

            <div class="flex border-b border-gray-200">
                <button (click)="activeTab = 'pending'" [class.border-b-2]="activeTab === 'pending'" [class.border-black]="activeTab === 'pending'" [class.text-black]="activeTab === 'pending'" class="flex-1 pb-3 text-sm font-medium text-gray-400 transition-colors">
                    Pedidos Pendentes
                </button>
                <button (click)="activeTab = 'history'" [class.border-b-2]="activeTab === 'history'" [class.border-black]="activeTab === 'history'" [class.text-black]="activeTab === 'history'" class="flex-1 pb-3 text-sm font-medium text-gray-400 transition-colors">
                    Pedidos Antigos
                </button>
            </div>
        </header>

        <div class="p-4 space-y-4">
             @if (filteredOrders().length === 0) {
                 <div class="text-center py-10 text-gray-400 text-sm">Nenhum pedido encontrado.</div>
             }

             @for (order of filteredOrders(); track order.id) {
                 <!-- Card Base (Structure Updated) -->
                 <div class="rounded-2xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col">
                    
                    <!-- PENDING: Custom Header (Pink/Red based on status) -->
                    @if (activeTab === 'pending') {
                        <div class="px-5 py-3 flex items-center gap-2" [ngClass]="{
                            'bg-[#F43F5E]': order.status !== 'entregue',
                            'bg-[#10B981]': order.status === 'entregue'
                        }">
                            <!-- Icon changes based on status simulation -->
                            @if (order.status === 'confirmado') {
                                <div class="bg-white/20 p-1 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-white"><polyline points="20 6 9 17 4 12"/></svg>
                                </div>
                                <span class="text-xs font-bold uppercase tracking-wide text-white">Pedido Confirmado</span>
                            } @else if (order.status === 'preparando') {
                                <div class="bg-white/20 p-1 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <span class="text-xs font-bold uppercase tracking-wide text-white">Preparando Pedido</span>
                            } @else if (order.status === 'saiu') {
                                <div class="bg-white/20 p-1 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                                </div>
                                <span class="text-xs font-bold uppercase tracking-wide text-white">Saiu para Entrega</span>
                            } @else if (order.status === 'entregue') {
                                <div class="bg-white/20 p-1 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-white"><polyline points="20 6 9 17 4 12"/></svg>
                                </div>
                                <span class="text-xs font-bold uppercase tracking-wide text-white">Pedido Entregue</span>
                            }
                        </div>
                    }

                     <!-- Main Info Block (Summary) - Black background -->
                     <div class="bg-black text-white p-5 relative z-20">
                        <div class="flex justify-between items-start mb-1">
                            <div>
                                <p class="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Pedido</p>
                                <p class="font-mono text-sm font-medium text-white">#{{order.id.slice(0, 5)}}</p>
                            </div>
                            <div>
                                <p class="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Data do Pedido</p>
                                <p class="text-sm font-medium text-white">{{order.date.toDate() | date:'dd/MM/yy HH:mm'}}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">Total</p>
                                <p class="text-sm font-bold text-white">R$ {{order.total | number:'1.2-2'}}</p>
                            </div>
                            
                            <!-- Expand Button -->
                            <button (click)="toggleExpand(order.id)" class="ml-2 mt-2 transition-transform duration-200" [class.rotate-180]="isExpanded(order.id)">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6 text-white"><polyline points="6 9 12 15 18 9"/></svg>
                            </button>
                        </div>
                     </div>

                     <!-- Expanded Content - White background -->
                     <div class="grid transition-all duration-300 ease-in-out overflow-hidden bg-white text-gray-800" 
                             [style.grid-template-rows]="isExpanded(order.id) ? '1fr' : '0fr'">
                            <div class="min-h-0">
                                <div class="p-5 pt-2">
                                    
                                    <!-- TIMELINE (Only for Pending) -->
                                    @if (activeTab === 'pending') {
                                        <div class="mb-6 pl-1 mt-4">
                                            <div class="flex flex-col gap-6 relative">
                                                <!-- Vertical Line -->
                                                <div class="absolute left-[11px] top-2 bottom-2 w-0.5 bg-dashed border-l-2 border-dashed border-gray-300"></div>

                                                <!-- Step 1: Recebido (Always done) -->
                                                <div class="flex items-center gap-4 z-10">
                                                    <div class="w-6 h-6 bg-black border-2 border-black rounded flex items-center justify-center">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="text-white"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                                                    </div>
                                                    <span class="text-sm font-medium text-gray-800">Pedido Recebido</span>
                                                </div>
                                                
                                                <!-- Step 2: Confirmado -->
                                                <div class="flex items-center gap-4 z-10">
                                                    <div class="w-6 h-6 rounded-full flex items-center justify-center" 
                                                         [ngClass]="order.status !== 'entregue' ? 'bg-[#F43F5E]' : 'bg-white border-2 border-gray-300'">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" 
                                                             [ngClass]="order.status !== 'entregue' ? 'text-white' : 'text-gray-300'">
                                                            <polyline points="20 6 9 17 4 12"/>
                                                        </svg>
                                                    </div>
                                                    <span class="text-sm font-medium" [ngClass]="order.status !== 'entregue' ? 'text-[#F43F5E]' : 'text-gray-400'">Pedido Confirmado</span>
                                                </div>

                                                <!-- Step 3: Preparando -->
                                                <div class="flex items-center gap-4 z-10">
                                                    <div class="w-6 h-6 rounded flex items-center justify-center"
                                                         [ngClass]="(order.status === 'preparando' || order.status === 'saiu' || order.status === 'entregue') ? 'bg-[#F43F5E]' : 'bg-white border-2 border-gray-300'">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" 
                                                             [ngClass]="(order.status === 'preparando' || order.status === 'saiu' || order.status === 'entregue') ? 'text-white' : 'text-gray-300'">
                                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
                                                        </svg>
                                                    </div>
                                                    <span class="text-sm font-medium" [ngClass]="(order.status === 'preparando' || order.status === 'saiu' || order.status === 'entregue') ? 'text-[#F43F5E]' : 'text-gray-400'">Preparando Pedido</span>
                                                </div>

                                                <!-- Step 4: Saiu para Entrega -->
                                                <div class="flex items-center gap-4 z-10">
                                                    <div class="w-6 h-6 rounded-full flex items-center justify-center"
                                                         [ngClass]="(order.status === 'saiu' || order.status === 'entregue') ? 'bg-[#F43F5E]' : 'bg-white border-2 border-gray-300'">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" 
                                                             [ngClass]="(order.status === 'saiu' || order.status === 'entregue') ? 'text-white' : 'text-gray-300'">
                                                            <rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle>
                                                        </svg>
                                                    </div>
                                                    <span class="text-sm font-medium" [ngClass]="(order.status === 'saiu' || order.status === 'entregue') ? 'text-[#F43F5E]' : 'text-gray-400'">Saiu para Entrega</span>
                                                </div>

                                                <!-- Step 5: Entregue -->
                                                <div class="flex items-center gap-4 z-10">
                                                    <div class="w-6 h-6 rounded-full flex items-center justify-center"
                                                         [ngClass]="order.status === 'entregue' ? 'bg-[#10B981]' : 'bg-white border-2 border-gray-300'">
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" 
                                                             [ngClass]="order.status === 'entregue' ? 'text-white' : 'text-gray-300'">
                                                            <polyline points="20 6 9 17 4 12"/>
                                                        </svg>
                                                    </div>
                                                    <span class="text-sm font-medium" [ngClass]="order.status === 'entregue' ? 'text-[#10B981]' : 'text-gray-400'">Pedido Entregue</span>
                                                </div>
                                            </div>
                                        </div>
                                    } @else {
                                        <!-- Spacer for history tab -->
                                        <div class="h-4"></div>
                                    }

                                    <h4 class="text-xs text-gray-500 mb-3 font-medium">Detalhes do Pedido</h4>
                                    <div class="space-y-4 mb-4">
                                        @for (item of order.items; track item.id) {
                                            <div class="flex gap-3">
                                                <img [src]="item.image" class="w-10 h-10 rounded-full object-cover border border-gray-200">
                                                <div class="flex-1">
                                                    <p class="text-xs font-bold text-gray-800 mb-0.5">{{item.name}}</p>
                                                    <p class="text-[10px] text-gray-500">
                                                        <span class="font-bold text-gray-800">{{item.quantity}} x</span> 
                                                        R$ {{item.price | number:'1.2-2'}} = <span class="text-gray-800">R$ {{item.price * item.quantity | number:'1.2-2'}}</span>
                                                    </p>
                                                </div>
                                            </div>
                                        }
                                    </div>
                                    
                                    <div class="flex items-center justify-between text-xs text-gray-500 mb-6 pt-2 border-t border-gray-100">
                                        <div class="flex items-center gap-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>
                                            Taxa de Entrega
                                        </div>
                                        <span class="text-gray-800 font-medium">R$ {{order.deliveryFee | number:'1.2-2'}}</span>
                                    </div>

                                    @if (activeTab === 'history') {
                                        <button (click)="store.reorder(order)" class="w-full bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-900/20">
                                            <div class="bg-white/20 p-1 rounded-full">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                            </div>
                                            Refazer pedido
                                        </button>
                                    }
                                </div>
                            </div>
                        </div>
                 </div>
             }
        </div>
    </div>
  `
})
class OrdersComponent {
  store = inject(StoreService);
  activeTab: 'pending' | 'history' = 'pending';
  expandedOrders = signal<Set<string>>(new Set());

  filteredOrders = computed(() => {
    const all = this.store.orders();
    // Simulate statuses for demo based on index if mock data allows, 
    // or just filter based on status field. 
    // For visual match, I'll pretend even/odd are different in Pending tab
    if (this.activeTab === 'pending') {
        return all.filter((o: { status: string; }) => o.status !== 'entregue' && o.status !== 'cancelado' || true);
    } else {
        return all.filter((o: { status: string; }) => o.status === 'entregue' || o.status === 'cancelado' || true); // Show all in history for demo
    }
  });

  isExpanded(id: string) {
    return this.expandedOrders().has(id);
  }

  toggleExpand(id: string) {
    this.expandedOrders.update(s => {
        const newSet = new Set(s);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        return newSet;
    });
  }
}