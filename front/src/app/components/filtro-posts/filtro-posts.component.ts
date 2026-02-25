import { Component, EventEmitter, Output } from '@angular/core';
import { Post } from '../../models/post';

export interface FiltroPost {
  tipo?: 'piloto' | 'equipe' | 'todos';
  notaMinima?: number;
  anoMinimo?: number;
  anoMaximo?: number;
  buscaTexto?: string;
}

@Component({
  selector: 'app-filtro-posts',
  standalone: false,
  templateUrl: './filtro-posts.component.html',
  styleUrl: './filtro-posts.component.scss'
})
export class FiltroPostsComponent {
  @Output() filtrosAplicados = new EventEmitter<FiltroPost>();

  tipoFiltro: 'piloto' | 'equipe' | 'todos' = 'todos';
  notaMinima: number = 0;
  anoMinimo: number | null = null;
  anoMaximo: number | null = null;
  buscaTexto: string = '';
  // Fazer uma verificação se com modificando o db.json para o back
  aplicarFiltros(): void {
    const filtros: FiltroPost = {
      tipo: this.tipoFiltro === 'todos' ? undefined : this.tipoFiltro,
      notaMinima: this.notaMinima > 0 ? this.notaMinima : undefined,
      anoMinimo: this.anoMinimo || undefined,
      anoMaximo: this.anoMaximo || undefined,
      buscaTexto: this.buscaTexto.trim() || undefined
    };

    this.filtrosAplicados.emit(filtros);
  }

  limparFiltros(): void {
    this.tipoFiltro = 'todos';
    this.notaMinima = 0;
    this.anoMinimo = null;
    this.anoMaximo = null;
    this.buscaTexto = '';

    this.filtrosAplicados.emit({});
  }
}
