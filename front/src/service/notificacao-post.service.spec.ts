import { TestBed } from '@angular/core/testing';
import { NotificacaoPostService, NotificacaoPost } from './notificacao-post.service';
import { Post } from '../../models/post';

describe('NotificacaoPostService', () => {
  let service: NotificacaoPostService;
  const mockPost: Post = {
    id: '1',
    titulo: 'Teste',
    imagem: 'test.jpg',
    tipo: 'piloto'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificacaoPostService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve inicializar com array vazio', () => {
    service.getNotificacoes().subscribe(notificacoes => {
      expect(notificacoes).toEqual([]);
    });
  });

  it('deve adicionar nova notificação quando notificarNovoPost é chamado', () => {
    service.notificarNovoPost(mockPost);
    
    const notificacoes = service.getNotificacoes();
    expect(notificacoes.length).toBe(1);
    expect(notificacoes[0].post).toEqual(mockPost);
    expect(notificacoes[0].lida).toBeFalse();
  });

  it('deve adicionar notificações no início do array', () => {
    const post1: Post = { ...mockPost, id: '1', titulo: 'Post 1' };
    const post2: Post = { ...mockPost, id: '2', titulo: 'Post 2' };
    
    service.notificarNovoPost(post1);
    service.notificarNovoPost(post2);
    
    const notificacoes = service.getNotificacoes();
    expect(notificacoes.length).toBe(2);
    expect(notificacoes[0].post.titulo).toBe('Post 2');
    expect(notificacoes[1].post.titulo).toBe('Post 1');
  });

  it('deve marcar notificação como lida', () => {
    service.notificarNovoPost(mockPost);
    const notificacoes = service.getNotificacoes();
    const id = notificacoes[0].id;
    
    service.marcarComoLida(id);
    
    const notificacoesAtualizadas = service.getNotificacoes();
    expect(notificacoesAtualizadas[0].lida).toBeTrue();
  });

  it('deve remover notificação específica', () => {
    service.notificarNovoPost(mockPost);
    const notificacoes = service.getNotificacoes();
    const id = notificacoes[0].id;
    
    service.removerNotificacao(id);
    
    expect(service.getNotificacoes().length).toBe(0);
  });

  it('deve limpar todas as notificações', () => {
    service.notificarNovoPost(mockPost);
    service.notificarNovoPost({ ...mockPost, id: '2' });
    
    service.limparTodas();
    
    expect(service.getNotificacoes().length).toBe(0);
  });

  it('deve retornar número correto de notificações não lidas', () => {
    service.notificarNovoPost(mockPost);
    service.notificarNovoPost({ ...mockPost, id: '2' });
    
    expect(service.getNotificacoesNaoLidas()).toBe(2);
    
    const notificacoes = service.getNotificacoes();
    service.marcarComoLida(notificacoes[0].id);
    
    expect(service.getNotificacoesNaoLidas()).toBe(1);
  });

  it('deve incrementar contadorId para cada nova notificação', () => {
    service.notificarNovoPost(mockPost);
    service.notificarNovoPost({ ...mockPost, id: '2' });
    
    const notificacoes = service.getNotificacoes();
    expect(notificacoes[0].id).toBe(1);
    expect(notificacoes[1].id).toBe(0);
  });
});

