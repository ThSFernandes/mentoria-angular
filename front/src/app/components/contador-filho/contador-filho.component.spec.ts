import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContadorFilhoComponent } from './contador-filho.component';

describe('ContadorFilhoComponent', () => {
  let component: ContadorFilhoComponent;
  let fixture: ComponentFixture<ContadorFilhoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContadorFilhoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ContadorFilhoComponent);
    component = fixture.componentInstance;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar contador com valorInicial no ngOnInit', () => {
    component.valorInicial = 10;
    component.ngOnInit();
    
    expect(component.contador).toBe(10);
  });

  it('deve incrementar contador pelo valor de incremento', () => {
    spyOn(component.valorAlterado, 'emit');
    
    component.valorInicial = 0;
    component.incremento = 5;
    component.ngOnInit();
    
    component.incrementar();
    
    expect(component.contador).toBe(5);
    expect(component.valorAlterado.emit).toHaveBeenCalledWith(5);
  });

  it('deve decrementar contador pelo valor de incremento', () => {
    spyOn(component.valorAlterado, 'emit');
    
    component.valorInicial = 10;
    component.incremento = 3;
    component.ngOnInit();
    
    component.decrementar();
    
    expect(component.contador).toBe(7);
    expect(component.valorAlterado.emit).toHaveBeenCalledWith(7);
  });

  it('deve resetar contador para valorInicial', () => {
    spyOn(component.valorAlterado, 'emit');
    
    component.valorInicial = 10;
    component.incremento = 5;
    component.ngOnInit();
    component.incrementar();
    component.incrementar();
    
    component.resetar();
    
    expect(component.contador).toBe(10);
    expect(component.valorAlterado.emit).toHaveBeenCalledWith(10);
  });

  it('deve usar valores padrão quando não especificados', () => {
    component.ngOnInit();
    
    expect(component.valorInicial).toBe(0);
    expect(component.incremento).toBe(1);
    expect(component.contador).toBe(0);
  });
});

