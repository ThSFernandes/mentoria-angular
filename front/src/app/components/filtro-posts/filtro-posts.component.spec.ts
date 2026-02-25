import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { FiltroPostsComponent } from './filtro-posts.component';

describe('FiltroPostsComponent', () => {
  let component: FiltroPostsComponent;
  let fixture: ComponentFixture<FiltroPostsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FiltroPostsComponent],
      imports: [FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FiltroPostsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com valores padrão', () => {
    expect(component.tipoFiltro).toBe('todos');
    expect(component.notaMinima).toBe(0);
    expect(component.anoMinimo).toBeNull();
    expect(component.anoMaximo).toBeNull();
    expect(component.buscaTexto).toBe('');
  });

  it('deve emitir filtros quando aplicarFiltros é chamado', () => {
    spyOn(component.filtrosAplicados, 'emit');
    
    component.tipoFiltro = 'piloto';
    component.notaMinima = 3;
    component.buscaTexto = 'Ferrari';
    
    component.aplicarFiltros();
    
    expect(component.filtrosAplicados.emit).toHaveBeenCalledWith({
      tipo: 'piloto',
      notaMinima: 3,
      anoMinimo: undefined,
      anoMaximo: undefined,
      buscaTexto: 'Ferrari'
    });
  });

  it('deve não incluir tipo quando for "todos"', () => {
    spyOn(component.filtrosAplicados, 'emit');
    
    component.tipoFiltro = 'todos';
    component.aplicarFiltros();
    
    expect(component.filtrosAplicados.emit).toHaveBeenCalledWith(
      jasmine.objectContaining({ tipo: undefined })
    );
  });

  it('deve não incluir notaMinima quando for 0', () => {
    spyOn(component.filtrosAplicados, 'emit');
    
    component.notaMinima = 0;
    component.aplicarFiltros();
    
    expect(component.filtrosAplicados.emit).toHaveBeenCalledWith(
      jasmine.objectContaining({ notaMinima: undefined })
    );
  });

  it('deve limpar todos os filtros quando limparFiltros é chamado', () => {
    spyOn(component.filtrosAplicados, 'emit');
    
    component.tipoFiltro = 'piloto';
    component.notaMinima = 5;
    component.anoMinimo = 2000;
    component.anoMaximo = 2020;
    component.buscaTexto = 'teste';
    
    component.limparFiltros();
    
    expect(component.tipoFiltro).toBe('todos');
    expect(component.notaMinima).toBe(0);
    expect(component.anoMinimo).toBeNull();
    expect(component.anoMaximo).toBeNull();
    expect(component.buscaTexto).toBe('');
    expect(component.filtrosAplicados.emit).toHaveBeenCalledWith({});
  });

  it('deve remover espaços em branco do buscaTexto', () => {
    spyOn(component.filtrosAplicados, 'emit');
    
    component.buscaTexto = '  Ferrari  ';
    component.aplicarFiltros();
    
    expect(component.filtrosAplicados.emit).toHaveBeenCalledWith(
      jasmine.objectContaining({ buscaTexto: 'Ferrari' })
    );
  });
});

