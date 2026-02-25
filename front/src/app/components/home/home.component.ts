import { Component } from '@angular/core';
import { Post } from '../../models/post';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { FiltroPost } from '../filtro-posts/filtro-posts.component';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  equipes: Post[] = [];
  equipesFiltradas: Post[] = [];

  mostrarModal = false;

  constructor(private buscarPostService: BuscarPostService) {}

  ngOnInit(): void {
    this.buscarPostService.listarPosts().subscribe({
      next: (data) => {
        this.equipes = data;
        this.equipesFiltradas = data;
      },
      error: (error) => {
        console.error('Erro ao buscar posts:', error);
      },
    });
  }

  abrirModal() {
    this.mostrarModal = true;
  }

  fecharModal() {
    this.mostrarModal = false;
  }

  atualizarLista(novo: Post) {
    this.equipes = [...this.equipes, novo];
    this.equipesFiltradas = [...this.equipesFiltradas, novo];
    this.fecharModal();
  }

  aplicarFiltros(filtros: FiltroPost): void {
    this.equipesFiltradas = this.filtrarPosts(this.equipes, filtros);
  }

  private filtrarPosts(posts: Post[], filtros: FiltroPost): Post[] {
    return posts.filter(post => {
      if (filtros.tipo && post.tipo !== filtros.tipo) {
        return false;
      }

      if (filtros.notaMinima !== undefined && filtros.notaMinima > 0) {
        if (!post.nota || post.nota < filtros.notaMinima) {
          return false;
        }
      }

      if (filtros.anoMinimo !== undefined && post.ano) {
        if (post.ano < filtros.anoMinimo) {
          return false;
        }
      }

      if (filtros.anoMaximo !== undefined && post.ano) {
        if (post.ano > filtros.anoMaximo) {
          return false;
        }
      }

      if (filtros.buscaTexto && filtros.buscaTexto.trim()) {
        const buscaLower = filtros.buscaTexto.toLowerCase().trim();
        if (!post.titulo.toLowerCase().includes(buscaLower)) {
          return false;
        }
      }

      return true;
    });
  }
}
