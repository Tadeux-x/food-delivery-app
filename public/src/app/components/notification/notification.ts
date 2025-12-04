import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { StoreService } from '../../store.service';

export @Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-0 left-0 right-0 z-[100] p-4 pointer-events-none flex justify-center">
      <div class="bg-white border border-[#34D399] rounded-2xl shadow-lg p-4 w-full max-w-md pointer-events-auto transition-all duration-500 transform"
           [class.translate-y-0]="store.notification().show"
           [class.opacity-100]="store.notification().show"
           [class.-translate-y-32]="!store.notification().show"
           [class.opacity-0]="!store.notification().show">
           
           <div class="flex items-start gap-3">
               <!-- Check Icon Square -->
               <div class="w-10 h-10 bg-[#4ADE80] rounded-lg flex items-center justify-center flex-shrink-0">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
               </div>
               
               <div class="flex-1 pt-0.5">
                   <h3 class="font-bold text-gray-800 text-sm mb-1">{{store.notification().title}}</h3>
                   <p class="text-xs text-gray-500 leading-tight">{{store.notification().message}}</p>
                   <p class="text-xs text-gray-500 leading-tight mt-1" *ngIf="store.notification().title === 'Pedido Enviado'">Acompanhe o status do pedido enviado ao restaurante.</p>
                   <p class="text-xs text-gray-500 leading-tight mt-1" *ngIf="store.notification().title.includes('Carrinho')">Adicione outros pratos ou realize o pagamento.</p>
               </div>

               <button (click)="store.hideNotification()" class="text-gray-400 hover:text-gray-600">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
               </button>
           </div>
      </div>
    </div>
  `
})

  
class NotificationComponent {
    store = inject(StoreService);
}

