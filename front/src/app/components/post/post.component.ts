import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post',
  standalone: false,
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss'],
})
export class PostComponent {
  @Input() post!: Post;

  get id(): string {
    return this.post?.id || '';
  }

  get titulo(): string {
    return this.post?.titulo || '';
  }

  get imagem(): string {
    return this.post?.imagem || '';
  }

  novoComentario = '';
  comentarios: string[] = [];
  campoInvalido = false;

  constructor(private router: Router) {}

  adicionarComentario() {
    const comentario = this.novoComentario.trim();

    if (comentario) {
      this.comentarios.push(comentario);
      this.novoComentario = '';
      this.campoInvalido = false;
    } else {
      this.campoInvalido = true;
    }
  }

 abrirDetalhes() {
  const url = this.router.serializeUrl(
    this.router.createUrlTree(['/post', this.id])
  );
  window.open(url, '_blank');
}

}
