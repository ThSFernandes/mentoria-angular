import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { CpfFormatDirective } from './cpf-format.directive';

@Component({
  template: `
    <input 
      type="text" 
      appCpfFormat
      [value]="cpfValue"
      (input)="cpfValue = $event.target.value">
    
    <input 
      type="text" 
      appCpfFormat
      [formControl]="cpfControl">
  `
})
class TestComponent {
  cpfValue = '';
  cpfControl = new FormControl('');
}

describe('CpfFormatDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputElement: HTMLInputElement;
  let directive: CpfFormatDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CpfFormatDirective, TestComponent],
      imports: [FormsModule, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const inputDebugElement = fixture.debugElement.query(By.directive(CpfFormatDirective));
    inputElement = inputDebugElement.nativeElement;
    directive = inputDebugElement.injector.get(CpfFormatDirective);
  });

  it('deve criar a diretiva', () => {
    expect(directive).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('deve formatar valor inicial se existir', () => {
      component.cpfValue = '12345678901';
      fixture.detectChanges();
      
      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('não deve fazer nada se valor inicial estiver vazio', () => {
      component.cpfValue = '';
      fixture.detectChanges();
      
      expect(inputElement.value).toBe('');
    });
  });

  describe('onInput - formatação durante digitação', () => {
    it('deve formatar CPF completo durante digitação', () => {
      inputElement.value = '12345678901';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('deve formatar CPF parcial com 3 dígitos', () => {
      inputElement.value = '123';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123');
    });

    it('deve formatar CPF parcial com 6 dígitos', () => {
      inputElement.value = '123456';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456');
    });

    it('deve formatar CPF parcial com 9 dígitos', () => {
      inputElement.value = '123456789';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789');
    });

    it('deve limitar a 11 dígitos', () => {
      inputElement.value = '123456789012345';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('deve remover caracteres não numéricos', () => {
      inputElement.value = '123.456.789-01';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('deve formatar mesmo com espaços e caracteres especiais', () => {
      inputElement.value = '123 456 789 01';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('deve retornar string vazia quando não há dígitos', () => {
      inputElement.value = 'abc';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('');
    });
  });

  describe('onInput - posicionamento do cursor', () => {
    it('deve ajustar cursor corretamente após inserir ponto', () => {
      inputElement.value = '123';
      inputElement.selectionStart = 3;
      inputElement.selectionEnd = 3;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "123.", cursor deve estar na posição 4
      expect(inputElement.selectionStart).toBe(4);
      expect(inputElement.selectionEnd).toBe(4);
    });

    it('deve ajustar cursor corretamente após inserir segundo ponto', () => {
      inputElement.value = '123456';
      inputElement.selectionStart = 6;
      inputElement.selectionEnd = 6;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "123.456", cursor deve estar na posição 7
      expect(inputElement.selectionStart).toBe(7);
      expect(inputElement.selectionEnd).toBe(7);
    });

    it('deve ajustar cursor corretamente após inserir traço', () => {
      inputElement.value = '12345678901';
      inputElement.selectionStart = 11;
      inputElement.selectionEnd = 11;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Após formatar para "123.456.789-01", cursor deve estar após o traço
      expect(inputElement.selectionStart).toBeGreaterThan(11);
    });

    it('deve manter cursor na posição correta ao digitar no meio do texto', () => {
      inputElement.value = '123';
      inputElement.selectionStart = 1;
      inputElement.selectionEnd = 1;
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Cursor deve estar na posição 1 (antes do segundo dígito)
      expect(inputElement.selectionStart).toBe(1);
    });
  });

  describe('onBlur', () => {
    it('deve formatar CPF ao perder foco', () => {
      inputElement.value = '12345678901';
      inputElement.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('não deve alterar valor já formatado ao perder foco', () => {
      inputElement.value = '123.456.789-01';
      inputElement.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });
  });

  describe('integração com FormControl', () => {
    it('deve atualizar FormControl ao formatar', () => {
      const reactiveInput = fixture.debugElement.queryAll(By.directive(CpfFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '12345678901';
      reactiveInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.cpfControl.value).toBe('123.456.789-01');
    });

    it('não deve emitir evento ao atualizar FormControl durante input', () => {
      const spy = jest.fn();
      component.cpfControl.valueChanges.subscribe(spy);
      
      const reactiveInput = fixture.debugElement.queryAll(By.directive(CpfFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '12345678901';
      reactiveInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      // Não deve emitir durante input (emitEvent: false)
      expect(spy).not.toHaveBeenCalled();
    });

    it('deve emitir evento ao atualizar FormControl durante blur', () => {
      const spy = jest.fn();
      component.cpfControl.valueChanges.subscribe(spy);
      
      const reactiveInput = fixture.debugElement.queryAll(By.directive(CpfFormatDirective))[1].nativeElement;
      
      reactiveInput.value = '12345678901';
      reactiveInput.dispatchEvent(new Event('blur'));
      fixture.detectChanges();

      // Deve emitir durante blur (emitEvent: true)
      expect(spy).toHaveBeenCalledWith('123.456.789-01');
    });
  });

  describe('casos extremos', () => {
    it('deve lidar com CPF com zeros à esquerda', () => {
      inputElement.value = '01234567890';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('012.345.678-90');
    });

    it('deve lidar com CPF com todos os dígitos iguais', () => {
      inputElement.value = '11111111111';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('111.111.111-11');
    });

    it('deve lidar com entrada muito longa', () => {
      inputElement.value = '12345678901234567890';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('123.456.789-01');
    });

    it('deve lidar com entrada vazia', () => {
      inputElement.value = '';
      inputElement.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(inputElement.value).toBe('');
    });
  });
});
