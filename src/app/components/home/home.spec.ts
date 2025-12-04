import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. Importe o nome correto da classe
import { HomeComponent } from './home';
// 2. Importe o serviço que o componente usa
import { StoreService } from '../../store.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      // 3. Adicione o StoreService aos providers
      providers: [StoreService] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});