import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NotificacaoPostComponent } from './notificacao-post.component';
import { NotificacaoPostService } from '../../../service/notificacao-post.service';
import { Post } from '../../../models/post';

describe('NotificacaoPostComponent', () => {
  let component: NotificacaoPostComponent;
  let fixture: ComponentFixture<NotificacaoPostComponent>;
  let notificacaoService: jasmine.SpyObj<NotificacaoPostService>;
  let router: jasmine.SpyObj<Router>;

  const mockPost: Post = {
    id: '1',
    titulo: 'Post Teste',
    imagem: 'test.jpg',
    tipo: 'piloto'
  };

  beforeEach(async () => {
    const notificacaoServiceSpy = jasmine.createSpyObj('NotificacaoPostService', [
      'marcarComoLida',
      'removerNotificacao',
      'limparTodas',
      'getNotificacoesNaoLidas'
    ], {
      notificacoes$: of([])
    });

    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [NotificacaoPostComponent],
      providers: [
        { provide: NotificacaoPostService, useValue: notificacaoServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NotificacaoPostComponent);
    component = fixture.componentInstance;
    notificacaoService = TestBed.inject(NotificacaoPostService) as jasmine.SpyObj<NotificacaoPostService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com notificacoes vazias', () => {
    expect(component.notificacoes).toEqual([]);
    expect(component.mostrarNotificacoes).toBeFalse();
  });

  it('deve alternar mostrarNotificacoes quando toggleNotificacoes é chamado', () => {
    component.toggleNotificacoes();
    expect(component.mostrarNotificacoes).toBeTrue();
    
    component.toggleNotificacoes();
    expect(component.mostrarNotificacoes).toBeFalse();
  });

  it('deve chamar marcarComoLida e navegar quando abrirPost é chamado', () => {
    const notificacao = {
      id: 1,
      post: mockPost,
      timestamp: new Date(),
      lida: false
    };
    
    component.abrirPost(notificacao);
    
    expect(notificacaoService.marcarComoLida).toHaveBeenCalledWith(1);
    expect(router.navigate).toHaveBeenCalledWith(['/post', '1']);
    expect(component.mostrarNotificacoes).toBeFalse();
  });

  it('deve remover notificação quando removerNotificacao é chamado', () => {
    const event = { stopPropagation: jasmine.createSpy() } as any;
    
    component.removerNotificacao(1, event);
    
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(notificacaoService.removerNotificacao).toHaveBeenCalledWith(1);
  });

  it('deve limpar todas as notificações', () => {
    component.limparTodas();
    
    expect(notificacaoService.limparTodas).toHaveBeenCalled();
  });

  it('deve retornar número de notificações não lidas', () => {
    notificacaoService.getNotificacoesNaoLidas.and.returnValue(3);
    
    expect(component.getNotificacoesNaoLidas()).toBe(3);
  });
});

