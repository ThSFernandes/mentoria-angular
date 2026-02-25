import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { DateFormatDirective } from './date-format.directive';

@Component({
  template: `
    <input 
      type="text" 
      appDateFormat
      [value]="dateValue"
      (input)="dateValue = $event.target.value">
    
    <input 
      type="text" 
      appDateFormat
      [formControl]="dateControl">
  `
})
class TestComponent {
  dateValue = '';
  dateControl = new FormControl('');
}

describe('DateFormatDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputElement: HTMLInputElement;
  let directive: DateFormatDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DateFormatDirective, TestComponent],
      imports: [FormsModule, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const inputDebugElement = fixture.debugElement.query(By.directive(DateFormatDirective));
    inputElement = inputDebugElement.nativeElement;
    directive = inputDebugElement.injector.get(DateFormatDirective);
  });

  it('deve criar a diretiva', () => {
    expect(directive).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('deve formatar valor inicial se existir', () => {
      component.dateValue = '01012000';
      fixture.detectChanges();
      
      expect(inputElement.value).toBe('01/01/2000');
    });

    it('não deve fazer nada se valor inicial estiver vazio', () => {
      component.dateValue = '';
      fixture.detectChanges();
      
      expect(inputElement.value).toBe('');
    });
  });

  describe('onInput - formatação durante digitação', () => {
    it('deve formatar data completa durante digitação', () => {
      inputElement.value = '01012000';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve formatar data parcial com 2 dígitos (dia)', () => {
      inputElement.value = '01';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01');
    });

    it('deve formatar data parcial com 4 dígitos (dia/mês)', () => {
      inputElement.value = '0101';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01');
    });

    it('deve limitar a 8 dígitos', () => {
      inputElement.value = '010120001234';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve remover caracteres não numéricos', () => {
      inputElement.value = '01/01/2000';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve formatar mesmo com espaços e caracteres especiais', () => {
      inputElement.value = '01 01 2000';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve retornar string vazia quando não há dígitos', () => {
      inputElement.value = 'abc';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('');
    });
  });

  describe('onInput - posicionamento do cursor', () => {
    it('deve ajustar cursor corretamente após inserir primeira barra', () => {
      inputElement.value = '01';
      inputElement.selectionStart = 2;
      inputElement.selectionEnd = 2;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "01/", cursor deve estar na posição 3
      expect(inputElement.selectionStart).toBe(3);
      expect(inputElement.selectionEnd).toBe(3);
    });

    it('deve ajustar cursor corretamente após inserir segunda barra', () => {
      inputElement.value = '0101';
      inputElement.selectionStart = 4;
      inputElement.selectionEnd = 4;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "01/01/", cursor deve estar na posição 5
      expect(inputElement.selectionStart).toBe(5);
      expect(inputElement.selectionEnd).toBe(5);
    });

    it('deve ajustar cursor corretamente ao digitar ano completo', () => {
      inputElement.value = '01012000';
      inputElement.selectionStart = 8;
      inputElement.selectionEnd = 8;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "01/01/2000", cursor deve estar no final
      expect(inputElement.selectionStart).toBe(10);
      expect(inputElement.selectionEnd).toBe(10);
    });

    it('deve manter cursor na posição correta ao digitar no meio do texto', () => {
      inputElement.value = '01';
      inputElement.selectionStart = 1;
      inputElement.selectionEnd = 1;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Cursor deve estar na posição 1 (antes do segundo dígito)
      expect(inputElement.selectionStart).toBe(1);
    });

    it('deve ajustar cursor corretamente ao inserir dígito após barra', () => {
      inputElement.value = '01/0';
      inputElement.selectionStart = 4;
      inputElement.selectionEnd = 4;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Cursor deve estar após o dígito inserido
      expect(inputElement.selectionStart).toBe(4);
    });
  });

  describe('onBlur', () => {
    it('deve formatar data ao perder foco', () => {
      inputElement.value = '01012000';
      inputElement.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('não deve alterar valor já formatado ao perder foco', () => {
      inputElement.value = '01/01/2000';
      inputElement.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });
  });

  describe('integração com FormControl', () => {
    it('deve atualizar FormControl ao formatar', () => {
      const reactiveInput = fixture.debugElement.queryAll(By.directive(DateFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '01012000';
      reactiveInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.dateControl.value).toBe('01/01/2000');
    });

    it('não deve emitir evento ao atualizar FormControl durante input', () => {
      const spy = jest.fn();
      component.dateControl.valueChanges.subscribe(spy);
      
      const reactiveInput = fixture.debugElement.queryAll(By.directive(DateFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '01012000';
      reactiveInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Não deve emitir durante input (emitEvent: false)
      expect(spy).not.toHaveBeenCalled();
    });

    it('deve emitir evento ao atualizar FormControl durante blur', () => {
      const spy = jest.fn();
      component.dateControl.valueChanges.subscribe(spy);
      
      const reactiveInput = fixture.debugElement.queryAll(By.directive(DateFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '01012000';
      reactiveInput.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      // Deve emitir durante blur (emitEvent: true)
      expect(spy).toHaveBeenCalledWith('01/01/2000');
    });
  });

  describe('casos extremos', () => {
    it('deve lidar com data com zeros à esquerda', () => {
      inputElement.value = '01012000';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve lidar com data com todos os dígitos iguais', () => {
      inputElement.value = '11111111';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('11/11/1111');
    });

    it('deve lidar com entrada muito longa', () => {
      inputElement.value = '010120001234567890';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('01/01/2000');
    });

    it('deve lidar com entrada vazia', () => {
      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('');
    });

    it('deve lidar com entrada parcial de 3 dígitos', () => {
      inputElement.value = '123';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('12/3');
    });

    it('deve lidar com entrada parcial de 5 dígitos', () => {
      inputElement.value = '12345';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('12/34/5');
    });
  });

  describe('validação de formato', () => {
    it('deve formatar corretamente diferentes datas', () => {
      const testCases = [
        { input: '01012000', expected: '01/01/2000' },
        { input: '31122023', expected: '31/12/2023' },
        { input: '15061990', expected: '15/06/1990' },
        { input: '29022024', expected: '29/02/2024' }
      ];

      testCases.forEach(({ input, expected }) => {
        inputElement.value = input;
        inputElement.dispatchEvent(new Event('input'));
        fixture.detectChanges();
        expect(inputElement.value).toBe(expected);
      });
    });
  });
});
