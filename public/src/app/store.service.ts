import { computed, Injectable, signal } from "@angular/core";
import { onAuthStateChanged, signInAnonymously, signInWithCustomToken, User } from "firebase/auth";
import { addDoc, collection, doc, getDocs, onSnapshot, setDoc, Timestamp, updateDoc } from "firebase/firestore";

// Importações necessárias do Firebase (adicione conforme sua configuração)
import { auth, db, appId } from './firebase.config'; // Ajuste o caminho conforme necessário

// Declaração de variável global (se aplicável)
declare const __initial_auth_token: string | undefined;

// --- INTERFACES ---
export interface Dish {
ingredients: any;
time: any;
discount: any;
originalPrice: any;
rating: any;
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isFavorite: boolean;
}

interface CartItem extends Dish {
  quantity: number;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  status: 'confirmado' | 'preparando' | 'saiu' | 'entregue';
  date: any; // Timestamp do Firebase
  userId: string;
}

interface Notification {
  show: boolean;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

// Dados iniciais (importe ou declare conforme necessário)
const INITIAL_DISHES: Dish[] = []; // Adicione seus pratos iniciais aqui

// --- STORE SERVICE (Gerenciamento de Estado) ---
@Injectable({ providedIn: 'root' })
export class StoreService {
  user = signal<User | null>(null);
  currentView = signal<'home' | 'details' | 'cart' | 'orders' | 'favorites' | 'cart-details'>('home');
  selectedDish = signal<Dish | null>(null);
  
  // Notificação
  notification = signal<Notification>({ show: false, title: '', message: '', type: 'success' });
  
  // Dados do Firestore
  dishes = signal<Dish[]>([]);
  cart = signal<CartItem[]>([]);
  orders = signal<Order[]>([]);

  // Computados
  cartCount = computed(() => this.cart().reduce((acc, item) => acc + item.quantity, 0));
  cartSubtotal = computed(() => this.cart().reduce((acc, item) => acc + (item.price * item.quantity), 0));
  deliveryFee = signal(14.90);
  cartTotal = computed(() => this.cartSubtotal() + this.deliveryFee());
  
  // Favoritos Computados
  favoriteDishes = computed(() => this.dishes().filter(d => d.isFavorite));

  constructor() {
    this.initAuth();
  }

  async initAuth() {
    try {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    } catch (error) {
      console.error('Auth error:', error);
      try { 
        await signInAnonymously(auth); 
      } catch (e) { 
        console.error('Fallback auth failed', e); 
      }
    }

    onAuthStateChanged(auth, (u) => {
      this.user.set(u);
      if (u) {
        this.loadDishes();
        this.loadOrders(u.uid);
      }
    });
  }

  async loadDishes() {
    try {
      const dishesRef = collection(db, 'artifacts', appId, 'public', 'data', 'dishes_v2');
      const snapshot = await getDocs(dishesRef);
      
      if (snapshot.empty) {
        console.log('Seeding initial data...');
        for (const dish of INITIAL_DISHES) {
          await setDoc(doc(dishesRef, dish.id), dish);
        }
        this.dishes.set(INITIAL_DISHES);
      } else {
        const loadedDishes = snapshot.docs.map(d => d.data() as Dish);
        const processedDishes = loadedDishes.map(d => ({ ...d, isFavorite: !!d.isFavorite }));
        this.dishes.set(processedDishes);
      }
    } catch (error) {
      console.error('Error loading dishes:', error);
    }
  }

  loadOrders(uid: string) {
    const ordersRef = collection(db, 'artifacts', appId, 'users', uid, 'orders');
    onSnapshot(ordersRef, (snap) => {
      const loadedOrders = snap.docs.map(d => ({...d.data(), id: d.id} as Order));
      loadedOrders.sort((a, b) => (b.date?.seconds || 0) - (a.date?.seconds || 0));
      this.orders.set(loadedOrders);
    }, (error) => {
      console.error('Error listening to orders:', error);
    });
  }

  // --- AÇÕES ---

  showNotification(title: string, message: string) {
    this.notification.set({ show: true, title, message, type: 'success' });
    setTimeout(() => {
      this.notification.update(n => ({ ...n, show: false }));
    }, 3000); // Esconde após 3 segundos
  }

  hideNotification() {
    this.notification.update(n => ({ ...n, show: false }));
  }

  addToCart(dish: Dish, qty: number = 1) {
    this.cart.update(current => {
      const existing = current.find(item => item.id === dish.id);
      if (existing) {
        return current.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...current, { ...dish, quantity: qty }];
    });
    this.showNotification('Prato Adicionado no Carrinho', 'O seu prato foi adicionado com sucesso!');
  }

  setCartQuantity(dishId: string, qty: number) {
    this.cart.update(current => {
      if (qty <= 0) {
        return current.filter(item => item.id !== dishId);
      }
      return current.map(item => item.id === dishId ? { ...item, quantity: qty } : item);
    });
  }

  removeFromCart(dishId: string) {
    this.cart.update(current => current.filter(item => item.id !== dishId));
  }

  updateQuantity(dishId: string, delta: number) {
    this.cart.update(current => {
      return current
        .map(item => {
          if (item.id === dishId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(item => item.quantity > 0); // Remove itens com quantidade <= 0
    });
  }

  toggleFavorite(dishId: string) {
    this.dishes.update(current => 
      current.map(d => d.id === dishId ? { ...d, isFavorite: !d.isFavorite } : d)
    );
    if (this.selectedDish()?.id === dishId) {
      this.selectedDish.update(d => d ? { ...d, isFavorite: !d.isFavorite } : null);
    }
  }

  async placeOrder() {
    const u = this.user();
    if (!u || this.cart().length === 0) return;

    const newOrder: any = {
      items: this.cart(),
      total: this.cartTotal(),
      deliveryFee: this.deliveryFee(),
      status: 'confirmado',
      date: Timestamp.now(),
      userId: u.uid
    };

    const ordersRef = collection(db, 'artifacts', appId, 'users', u.uid, 'orders');
    const docRef = await addDoc(ordersRef, newOrder);
    
    this.cart.set([]);
    this.showNotification('Pedido Enviado', 'O seu pedido foi enviado com sucesso!');
    this.currentView.set('orders');

    // --- LÓGICA DE ATUALIZAÇÃO AUTOMÁTICA ---
    
    // 1. Atualiza para "Preparando" após 3 segundos
    setTimeout(() => {
      updateDoc(docRef, { status: 'preparando' }).catch(err => console.error("Erro update preparando", err));
    }, 3000);

    // 2. Atualiza para "Saiu para Entrega" após 8 segundos
    setTimeout(() => {
      updateDoc(docRef, { status: 'saiu' }).catch(err => console.error("Erro update saiu", err));
    }, 8000);

    // 3. Atualiza para "Entregue" após 15 segundos
    setTimeout(() => {
      updateDoc(docRef, { status: 'entregue' }).catch(err => console.error("Erro update entregue", err));
    }, 15000);
  }

  navigateToDetails(dish: Dish) {
    this.selectedDish.set(dish);
    this.currentView.set('details');
  }

  navigateToCartDetails(dish: Dish) {
    this.selectedDish.set(dish);
    this.currentView.set('cart-details');
  }

  reorder(order: Order) {
    order.items.forEach(item => {
      // Adiciona sem disparar notificação individual para cada item
      this.cart.update(current => {
        const existing = current.find(i => i.id === item.id);
        if (existing) {
          return current.map(i => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i);
        }
        return [...current, { ...item, quantity: item.quantity }];
      });
    });
    this.showNotification('Prato Adicionado no Carrinho', 'Itens do pedido anterior adicionados!');
    this.currentView.set('cart');
  }
}