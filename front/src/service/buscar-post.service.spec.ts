import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { BuscarPostService } from './buscar-post.service';
import { Post } from '../app/models/post';

describe('BuscarPostService', () => {
  let service: BuscarPostService;
  let httpMock: HttpTestingController;

  const mockPosts: Post[] = [
    { id: '1', titulo: 'Teste 1', imagem: 'img1.jpg', tipo: 'equipe' },
    { id: '2', titulo: 'Teste 2', imagem: 'img2.jpg', tipo: 'equipe' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [BuscarPostService]
    });

    service = TestBed.inject(BuscarPostService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('deve retornar lista de posts', () => {
    service.listarPosts().subscribe(posts => {
      expect(posts.length).toBe(2);
      expect(posts).toEqual(mockPosts);
    });

    const req = httpMock.expectOne('http://localhost:4000/posts');
    expect(req.request.method).toBe('GET');
    req.flush(mockPosts);
  });

  it('deve buscar um post por ID', () => {
    const mockPost: Post = mockPosts[0];

    service.buscarPorId(1).subscribe(post => {
      expect(post).toEqual(mockPost);
    });

    const req = httpMock.expectOne('http://localhost:4000/posts/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockPost);
  });

  it('deve criar um novo post', () => {
    const novoPost: Post = {
      id: '',
      titulo: 'Novo Post',
      imagem: 'img3.jpg',
      tipo: 'equipe',
      produtor: 'Fabricante',
      genero: 'País',
      ano: 2020,
      duracao: '10 vitórias',
      nota: 4,
      descricao: 'Descrição'
    };

    const postCriado = { ...novoPost, id: '3' };

    service.criarPost(novoPost).subscribe(post => {
      expect(post).toEqual(postCriado);
      expect(post.id).toBe('3');
    });

    const req = httpMock.expectOne('http://localhost:4000/posts');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(novoPost);
    req.flush(postCriado);
  });

  it('deve tratar erro ao listar posts', () => {
    service.listarPosts().subscribe({
      next: () => fail('deveria ter falhado'),
      error: (error) => {
        expect(error.status).toBe(500);
      }
    });

    const req = httpMock.expectOne('http://localhost:4000/posts');
    req.flush('Erro do servidor', { status: 500, statusText: 'Internal Server Error' });
  });

  it('deve tratar erro ao buscar post por ID', () => {
    service.buscarPorId(999).subscribe({
      next: () => fail('deveria ter falhado'),
      error: (error) => {
        expect(error.status).toBe(404);
      }
    });

    const req = httpMock.expectOne('http://localhost:4000/posts/999');
    req.flush('Post não encontrado', { status: 404, statusText: 'Not Found' });
  });

  it('deve tratar erro ao criar post', () => {
    const novoPost: Post = {
      id: '',
      titulo: 'Novo Post',
      imagem: 'img3.jpg',
      tipo: 'equipe'
    };

    service.criarPost(novoPost).subscribe({
      next: () => fail('deveria ter falhado'),
      error: (error) => {
        expect(error.status).toBe(400);
      }
    });

    const req = httpMock.expectOne('http://localhost:4000/posts');
    req.flush('Dados inválidos', { status: 400, statusText: 'Bad Request' });
  });
});
