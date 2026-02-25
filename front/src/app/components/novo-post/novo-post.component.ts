import { Component, EventEmitter, Output } from '@angular/core';
import { Post } from '../../models/post';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { NotificacaoPostService } from '../../../service/notificacao-post.service';

@Component({
  selector: 'app-novo-post',
  standalone: false,
  templateUrl: './novo-post.component.html',
  styleUrl: './novo-post.component.scss',
})
export class NovoPostComponent {
  @Output() fechar = new EventEmitter<void>();
  @Output() postAdicionado = new EventEmitter<Post>();

  tipoSelecionado: 'piloto' | 'equipe' | null = null;
  mostrarFormulario = false;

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

  novoPost: Post = {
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

  constructor(
    private buscarPostService: BuscarPostService,
    private notificacaoService: NotificacaoPostService
  ) {}

  selecionarTipo(tipo: 'piloto' | 'equipe') {
    this.tipoSelecionado = tipo;
    this.novoPost.tipo = tipo;
    this.mostrarFormulario = true;
  }

  voltarSelecao() {
    this.tipoSelecionado = null;
    this.mostrarFormulario = false;
    this.novoPost = {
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
  }

  validarCampos(): boolean {
    const anoAtual = new Date().getFullYear();
    const anoMinimo = this.novoPost.tipo === 'piloto' ? 1950 : 1900;
    
    this.errors = {
      titulo: !this.novoPost.titulo.trim(),
      imagem: !this.novoPost.imagem.trim(),
      ano:
        !this.novoPost.ano ||
        this.novoPost.ano < anoMinimo ||
        (this.novoPost.tipo === 'piloto' && this.novoPost.ano > anoAtual - 16) ||
        (this.novoPost.tipo === 'equipe' && this.novoPost.ano > anoAtual),
      nota:
        this.novoPost.nota == null ||
        this.novoPost.nota < 1 ||
        this.novoPost.nota > 5,
    };

    return !Object.values(this.errors).includes(true);
  }

  salvar() {
    if (!this.validarCampos()) return;

    this.buscarPostService.listarPosts().subscribe((posts) => {
      const maiorId = Math.max(...posts.map((p) => Number(p.id)));

      this.novoPost.id = String(maiorId + 1);

      this.buscarPostService.criarPost(this.novoPost).subscribe({
        next: (postCriado) => {
          this.notificacaoService.notificarNovoPost(postCriado);
          
          this.postAdicionado.emit(postCriado);
          this.fechar.emit();
        },
      });
    });
  }

  cancelar() {
    this.fechar.emit();
  }
}
