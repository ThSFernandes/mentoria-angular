import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ContadorPaiComponent } from './contador-pai.component';
import { ContadorFilhoComponent } from '../contador-filho/contador-filho.component';

describe('ContadorPaiComponent', () => {
  let component: ContadorPaiComponent;
  let fixture: ComponentFixture<ContadorPaiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContadorPaiComponent, ContadorFilhoComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(ContadorPaiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com valores padrão', () => {
    expect(component.valorInicial).toBe(10);
    expect(component.incremento).toBe(5);
    expect(component.valorAtual).toBe(10);
  });

  it('deve atualizar valorAtual quando onValorAlterado é chamado', () => {
    component.onValorAlterado(15);
    
    expect(component.valorAtual).toBe(15);
  });

  it('deve resetar contador filho quando resetarContador é chamado', () => {
    fixture.detectChanges();
    const filhoComponent = component.contadorFilho;
    
    if (filhoComponent) {
      filhoComponent.contador = 20;
      component.resetarContador();
      
      expect(filhoComponent.contador).toBe(component.valorInicial);
      expect(component.valorAtual).toBe(component.valorInicial);
    }
  });

  it('deve alterar valorInicial e atualizar contador filho', () => {
    fixture.detectChanges();
    const novoValor = 50;
    
    component.valorInicial = novoValor;
    component.alterarValorInicial();
    
    expect(component.valorInicial).toBe(novoValor);
    expect(component.valorAtual).toBe(novoValor);
  });
});

