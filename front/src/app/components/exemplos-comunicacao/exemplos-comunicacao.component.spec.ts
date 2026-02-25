import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExemplosComunicacaoComponent } from './exemplos-comunicacao.component';

describe('ExemplosComunicacaoComponent', () => {
  let component: ExemplosComunicacaoComponent;
  let fixture: ComponentFixture<ExemplosComunicacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExemplosComunicacaoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ExemplosComunicacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });
});

