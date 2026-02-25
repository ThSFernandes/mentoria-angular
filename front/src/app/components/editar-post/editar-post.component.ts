import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Post } from '../../models/post';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { ComunicacaoService } from '../../../service/comunicacao.service';

@Component({
  selector: 'app-editar-post',
  standalone: false,
  templateUrl: './editar-post.component.html',
  styleUrl: './editar-post.component.scss'
})
export class EditarPostComponent implements OnInit {
  @Input() post!: Post;
  @Output() fechar = new EventEmitter<void>();
  @Output() postAtualizado = new EventEmitter<Post>();

  postEditado: Post = {
    id: '',
    titulo: '',
    imagem: '',
    tipo: undefined,
    produtor: '',
    genero: '',
    ano: 0,
    duracao: '',
    nota: 0,
    descricao: '',
  };

  errors: {
    titulo: boolean;
    imagem: boolean;
    ano: boolean;
    nota: boolean;
  } = {
    titulo: false,
    imagem: false,
    ano: false,
    nota: false,
  };

  constructor(
    private buscarPostService: BuscarPostService,
    private comunicacaoService: ComunicacaoService
  ) {}

  ngOnInit(): void {
    if (this.post) {
      this.postEditado = {
        id: this.post.id,
        titulo: this.post.titulo || '',
        imagem: this.post.imagem || '',
        tipo: this.post.tipo,
        produtor: this.post.produtor || '',
        genero: this.post.genero || '',
        ano: this.post.ano || 0,
        duracao: this.post.duracao || '',
        nota: this.post.nota || 0,
        descricao: this.post.descricao || '',
      };
    }
  }

  validarCampos(): boolean {
    const anoAtual = new Date().getFullYear();
    const anoMinimo = this.postEditado.tipo === 'piloto' ? 1950 : 1900;
    
    this.errors = {
      titulo: !this.postEditado.titulo.trim(),
      imagem: !this.postEditado.imagem.trim(),
      ano:
        !this.postEditado.ano ||
        this.postEditado.ano < anoMinimo ||
        (this.postEditado.tipo === 'piloto' && this.postEditado.ano > anoAtual - 16) ||
        (this.postEditado.tipo === 'equipe' && this.postEditado.ano > anoAtual),
      nota:
        this.postEditado.nota == null ||
        this.postEditado.nota < 1 ||
        this.postEditado.nota > 5,
    };

    return !Object.values(this.errors).includes(true);
  }

  salvar(): void {
    if (!this.validarCampos()) return;

    this.buscarPostService.atualizarPost(this.postEditado.id, this.postEditado).subscribe({
      next: (postAtualizado: Post) => {
        this.comunicacaoService.enviarMensagem(
          `Post "${postAtualizado.titulo}" foi atualizado com sucesso!`,
          'sucesso'
        );
        
        this.postAtualizado.emit(postAtualizado);
        this.fechar.emit();
      },
      error: (error: any) => {
        console.error('Erro ao atualizar post:', error);
        this.comunicacaoService.enviarMensagem(
          'Erro ao atualizar post. Tente novamente.',
          'erro'
        );
      }
    });
  }

  cancelar(): void {
    this.fechar.emit();
  }
}
