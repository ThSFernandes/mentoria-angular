import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-contador-filho',
  standalone: false,
  templateUrl: './contador-filho.component.html',
  styleUrl: './contador-filho.component.scss'
})
export class ContadorFilhoComponent implements OnInit {
  @Input() valorInicial: number = 0;
  @Input() incremento: number = 1;

  @Output() valorAlterado = new EventEmitter<number>();

  contador: number = 0;

  ngOnInit(): void {
    this.contador = this.valorInicial;
  }

  incrementar(): void {
    this.contador += this.incremento;
    this.valorAlterado.emit(this.contador);
  }

  decrementar(): void {
    this.contador -= this.incremento;
    this.valorAlterado.emit(this.contador);
  }

  resetar(): void {
    this.contador = this.valorInicial;
    this.valorAlterado.emit(this.contador);
  }
}
