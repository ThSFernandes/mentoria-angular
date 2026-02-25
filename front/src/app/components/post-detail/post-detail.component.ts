import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Post } from '../../models/post';
import { BuscarPostService } from '../../../service/buscar-post.service';

@Component({
  selector: 'app-post-detail',
  standalone: false,
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.scss'],
})
export class PostDetailComponent implements OnInit {
  post?: Post;
  comentarioForm!: FormGroup;
  mostrarModalEdicao = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private buscarPostService: BuscarPostService,
    private fb: FormBuilder
  ) {
    this.comentarioForm = this.fb.group({
      texto: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  avaliacao = 0;
  idPost = 0;
  comentarios: { autor: string; texto: string }[] = [];

  ngOnInit(): void {
    this.idPost = Number(this.route.snapshot.paramMap.get('id'));

    this.buscarPostService.buscarPorId(this.idPost).subscribe({
      next: (data) => {
        this.post = data;

        const salvar = localStorage.getItem(`comentarios_${this.idPost}`);
        this.comentarios = salvar ? JSON.parse(salvar) : [];
        const estrelasSalvas = localStorage.getItem(`avaliacao_${this.idPost}`);
        this.avaliacao = estrelasSalvas ? Number(estrelasSalvas) : 0;
      },
    });
  }

  setAvaliacao(valor: number) {
    this.avaliacao = valor;
    localStorage.setItem(`avaliacao_${this.idPost}`, String(valor));
  }

  addComentario() {
    if (this.comentarioForm.invalid) {
      this.comentarioForm.markAllAsTouched();
      return;
    }

    const textoComentario = this.comentarioForm.get('texto')?.value?.trim();

    if (!textoComentario) {
      this.comentarioForm.get('texto')?.setErrors({ required: true });
      return;
    }

    this.comentarios.push({
      autor: 'Anônimo',
      texto: textoComentario,
    });

    this.comentarioForm.reset();

    localStorage.setItem(
      `comentarios_${this.idPost}`,
      JSON.stringify(this.comentarios)
    );
  }

  get textoControl() {
    return this.comentarioForm.get('texto');
  }

  get campoInvalido() {
    const control = this.textoControl;
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  abrirModalEdicao(): void {
    this.mostrarModalEdicao = true;
  }

  fecharModalEdicao(): void {
    this.mostrarModalEdicao = false;
  }

  onPostAtualizado(postAtualizado: Post): void {
    this.post = postAtualizado;
    this.fecharModalEdicao();
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/post', postAtualizado.id]);
    });
  }
}
