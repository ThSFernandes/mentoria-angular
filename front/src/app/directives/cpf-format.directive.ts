import { Directive, ElementRef, HostListener, OnInit, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appCpfFormat]',
  standalone: false
})
export class CpfFormatDirective implements OnInit {
  constructor(
    private el: ElementRef<HTMLInputElement>,
    @Optional() private control: NgControl
  ) {}

  ngOnInit(): void {
    if (this.el.nativeElement.value) {
      this.formatar(this.el.nativeElement.value);
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const valorAntigo = input.value;
    const cursorPosition = input.selectionStart || 0;
    const valorFormatado = this.formatar(valorAntigo);

    if (valorAntigo !== valorFormatado) {
      input.value = valorFormatado;

      const newCursorPosition = this.ajustarPosicaoCursor(
        cursorPosition,
        valorAntigo,
        valorFormatado
      );
      input.setSelectionRange(newCursorPosition, newCursorPosition);

      if (this.control?.control) {
        this.control.control.setValue(valorFormatado, { emitEvent: false });
      }
    }
  }

  @HostListener('blur', ['$event'])
  onBlur(event: Event): void {
    const input = event.target as HTMLInputElement;
    const valorFormatado = this.formatar(input.value);

    if (input.value !== valorFormatado) {
      input.value = valorFormatado;
      if (this.control?.control) {
        this.control.control.setValue(valorFormatado, { emitEvent: true });
      }
    }
  }

  private formatar(valor: string): string {
    const numeros = valor.replace(/\D/g, '');

    const numerosLimitados = numeros.substring(0, 11);

    if (!numerosLimitados) {
      return '';
    }

    if (numerosLimitados.length <= 3) {
      return numerosLimitados;
    } else if (numerosLimitados.length <= 6) {
      return `${numerosLimitados.substring(0, 3)}.${numerosLimitados.substring(3)}`;
    } else if (numerosLimitados.length <= 9) {
      return `${numerosLimitados.substring(0, 3)}.${numerosLimitados.substring(3, 6)}.${numerosLimitados.substring(6)}`;
    } else {
      return `${numerosLimitados.substring(0, 3)}.${numerosLimitados.substring(3, 6)}.${numerosLimitados.substring(6, 9)}-${numerosLimitados.substring(9, 11)}`;
    }
  }

  private ajustarPosicaoCursor(posicaoAntiga: number, valorAntigo: string, valorNovo: string): number {
    const digitosAntesDoCursor = valorAntigo.substring(0, posicaoAntiga).replace(/\D/g, '').length;

    let digitosEncontrados = 0;
    let novaPosicao = 0;

    for (let i = 0; i < valorNovo.length && digitosEncontrados < digitosAntesDoCursor; i++) {
      if (/\d/.test(valorNovo[i])) {
        digitosEncontrados++;
      }
      novaPosicao = i + 1;
    }

    if (novaPosicao < valorNovo.length && /[.\-]/.test(valorNovo[novaPosicao])) {
      novaPosicao++;
    }

    return novaPosicao;
  }
}
