import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. Importar o nome correto da classe: CartComponent
// 2. O arquivo geralmente chama-se 'cart.component'
import { CartComponent } from './cart';
import { StoreService } from '../../store.service';

describe('CartComponent', () => {
  let component: CartComponent; // Usar o tipo correto
  let fixture: ComponentFixture<CartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Como é um componente standalone, ele vai nos imports
      imports: [CartComponent], 
      // 3. Precisamos fornecer o StoreService para o teste não falhar na injeção
      providers: [StoreService] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
