import { Component, Input, OnInit } from '@angular/core';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-estatisticas',
  standalone: false,
  templateUrl: './post-estatisticas.component.html',
  styleUrl: './post-estatisticas.component.scss'
})
export class PostEstatisticasComponent implements OnInit {
  @Input() post!: Post;
  @Input() mostrarDetalhes: boolean = true;

  estatisticas: {
    tipo: string;
    nota: number;
    ano: number | null;
    produtor: string | null;
    nacionalidade: string | null;
    vitorias: string | null;
  } = {
    tipo: '',
    nota: 0,
    ano: null,
    produtor: null,
    nacionalidade: null,
    vitorias: null
  };

  ngOnInit(): void {
    if (this.post) {
      this.estatisticas = {
        tipo: this.post.tipo || 'Não especificado',
        nota: this.post.nota || 0,
        ano: this.post.ano || null,
        produtor: this.post.produtor || null,
        nacionalidade: this.post.genero || null,
        vitorias: this.post.duracao || null
      };
    }
  }

  getCorNota(nota: number): string {
    if (nota >= 4) return '#4caf50';
    if (nota >= 3) return '#ff9800';
    return '#f44336';
  }

  getIconeTipo(tipo: string): string {
    return tipo === 'piloto' ? '👤' : tipo === 'equipe' ? '🏎️' : '❓';
  }

  getLabelProdutor(): string {
    return this.post.tipo === 'piloto' ? 'Equipe' : 'Fabricante';
  }

  getLabelAno(): string {
    return this.post.tipo === 'piloto' ? 'Nascimento' : 'Fundação';
  }
}
