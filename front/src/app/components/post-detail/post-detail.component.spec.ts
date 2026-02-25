import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostDetailComponent } from './post-detail.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { Post } from '../../models/post';

describe('PostDetailComponent', () => {
  let component: PostDetailComponent;
  let fixture: ComponentFixture<PostDetailComponent>;

  const mockPost: Post = {
    id: '10',
    titulo: 'Test Equipe',
    imagem: 'test.jpg',
    tipo: 'equipe' as 'equipe'
  };

  const buscarPostServiceMock = {
    buscarPorId: () => of(mockPost)
  };

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      declarations: [PostDetailComponent],
      imports: [ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '10' } } } },
        { provide: BuscarPostService, useValue: buscarPostServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PostDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar o post ao iniciar', () => {
    expect(component.post).toEqual(mockPost);
    expect(component.idPost).toBe(10);
  });

  it('deve inicializar o formulário de comentário', () => {
    expect(component.comentarioForm).toBeDefined();
    expect(component.comentarioForm.get('texto')).toBeDefined();
  });

  it('deve salvar avaliação no localStorage', () => {
    spyOn(localStorage, 'setItem');
    component.setAvaliacao(4);
    expect(localStorage.setItem).toHaveBeenCalledWith('avaliacao_10', '4');
    expect(component.avaliacao).toBe(4);
  });

  it('deve carregar avaliação do localStorage se existir', () => {
    localStorage.setItem('avaliacao_10', '5');
    component.ngOnInit();
    expect(component.avaliacao).toBe(5);
  });

  it('deve carregar comentarios do localStorage se existir', () => {
    const comentariosFake = [{ autor: 'User', texto: 'Muito bom!' }];
    localStorage.setItem('comentarios_10', JSON.stringify(comentariosFake));

    component.ngOnInit();

    expect(component.comentarios).toEqual(comentariosFake);
  });

  it('deve adicionar comentario e salvar no localStorage', () => {
    spyOn(localStorage, 'setItem');
    component.comentarioForm.get('texto')?.setValue('Novo comentário');
    component.addComentario();

    expect(component.comentarios.length).toBe(1);
    expect(component.comentarios[0].texto).toBe('Novo comentário');
    expect(component.comentarios[0].autor).toBe('Anônimo');
    expect(localStorage.setItem).toHaveBeenCalled();
  });

  it('não deve adicionar comentário vazio', () => {
    component.comentarioForm.get('texto')?.setValue('   ');
    component.addComentario();
    expect(component.comentarios.length).toBe(0);
  });

  it('não deve adicionar comentário se o formulário for inválido', () => {
    component.comentarioForm.get('texto')?.setValue('');
    component.addComentario();
    expect(component.comentarios.length).toBe(0);
  });

  it('deve marcar campo como inválido ao tentar adicionar comentário vazio', () => {
    component.comentarioForm.get('texto')?.setValue('');
    component.comentarioForm.get('texto')?.markAsTouched();
    component.addComentario();
    expect(component.campoInvalido).toBeTrue();
  });

  it('deve resetar o formulário após adicionar comentário', () => {
    component.comentarioForm.get('texto')?.setValue('Comentário válido');
    component.addComentario();
    expect(component.comentarioForm.get('texto')?.value).toBeNull();
  });

  it('deve retornar o controle de texto corretamente', () => {
    const control = component.textoControl;
    expect(control).toBeDefined();
    expect(control).toBe(component.comentarioForm.get('texto'));
  });

  it('deve verificar se o campo está inválido corretamente', () => {
    component.comentarioForm.get('texto')?.setValue('');
    component.comentarioForm.get('texto')?.markAsTouched();
    expect(component.campoInvalido).toBeTrue();

    component.comentarioForm.get('texto')?.setValue('Texto válido');
    component.comentarioForm.get('texto')?.markAsTouched();
    expect(component.campoInvalido).toBeFalse();
  });

  it('deve buscar post pelo ID da URL', () => {
    const route = TestBed.inject(ActivatedRoute);
    const id = route.snapshot.paramMap.get('id');
    expect(id).toBe('10');
    expect(component.idPost).toBe(10);
  });
});
