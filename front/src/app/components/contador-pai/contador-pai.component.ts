import { Component, ViewChild } from '@angular/core';
import { ContadorFilhoComponent } from '../contador-filho/contador-filho.component';

@Component({
  selector: 'app-contador-pai',
  standalone: false,
  templateUrl: './contador-pai.component.html',
  styleUrl: './contador-pai.component.scss'
})
export class ContadorPaiComponent {
  @ViewChild(ContadorFilhoComponent) contadorFilho!: ContadorFilhoComponent;

  valorInicial: number = 10;
  incremento: number = 5;
  valorAtual: number = 10;

  onValorAlterado(novoValor: number): void {
    this.valorAtual = novoValor;
  }

  resetarContador(): void {
    if (this.contadorFilho) {
      this.contadorFilho.resetar();
      this.valorAtual = this.valorInicial;
    }
  }

  alterarValorInicial(): void {
    this.valorInicial = Math.floor(Math.random() * 100);
    this.valorAtual = this.valorInicial;
    if (this.contadorFilho) {
      this.contadorFilho.contador = this.valorInicial;
    }
  }
}
