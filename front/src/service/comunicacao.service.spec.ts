import { TestBed } from '@angular/core/testing';
import { ComunicacaoService, Mensagem } from './comunicacao.service';

describe('ComunicacaoService', () => {
  let service: ComunicacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComunicacaoService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve inicializar com array vazio', () => {
    expect(service.getMensagens().length).toBe(0);
  });

  it('deve adicionar nova mensagem quando enviarMensagem é chamado', () => {
    service.enviarMensagem('Teste', 'info');
    
    const mensagens = service.getMensagens();
    expect(mensagens.length).toBe(1);
    expect(mensagens[0].texto).toBe('Teste');
    expect(mensagens[0].tipo).toBe('info');
  });

  it('deve usar tipo "info" como padrão', () => {
    service.enviarMensagem('Mensagem sem tipo');
    
    const mensagens = service.getMensagens();
    expect(mensagens[0].tipo).toBe('info');
  });

  it('deve adicionar múltiplas mensagens', () => {
    service.enviarMensagem('Mensagem 1', 'info');
    service.enviarMensagem('Mensagem 2', 'sucesso');
    service.enviarMensagem('Mensagem 3', 'erro');
    
    expect(service.getMensagens().length).toBe(3);
  });

  it('deve incrementar id para cada mensagem', () => {
    service.enviarMensagem('Mensagem 1');
    service.enviarMensagem('Mensagem 2');
    service.enviarMensagem('Mensagem 3');
    
    const mensagens = service.getMensagens();
    expect(mensagens[0].id).toBe(2);
    expect(mensagens[1].id).toBe(1);
    expect(mensagens[2].id).toBe(0);
  });

  it('deve remover mensagem específica', () => {
    service.enviarMensagem('Mensagem 1');
    service.enviarMensagem('Mensagem 2');
    const mensagens = service.getMensagens();
    const id = mensagens[0].id;
    
    service.removerMensagem(id);
    
    expect(service.getMensagens().length).toBe(1);
  });

  it('deve limpar todas as mensagens', () => {
    service.enviarMensagem('Mensagem 1');
    service.enviarMensagem('Mensagem 2');
    
    service.limparMensagens();
    
    expect(service.getMensagens().length).toBe(0);
  });

  it('deve criar timestamp ao enviar mensagem', () => {
    const antes = new Date();
    service.enviarMensagem('Teste');
    const depois = new Date();
    
    const mensagens = service.getMensagens();
    const timestamp = mensagens[0].timestamp;
    
    expect(timestamp.getTime()).toBeGreaterThanOrEqual(antes.getTime());
    expect(timestamp.getTime()).toBeLessThanOrEqual(depois.getTime());
  });

  it('deve aceitar diferentes tipos de mensagem', () => {
    service.enviarMensagem('Info', 'info');
    service.enviarMensagem('Sucesso', 'sucesso');
    service.enviarMensagem('Erro', 'erro');
    service.enviarMensagem('Aviso', 'aviso');
    
    const mensagens = service.getMensagens();
    expect(mensagens[0].tipo).toBe('aviso');
    expect(mensagens[1].tipo).toBe('erro');
    expect(mensagens[2].tipo).toBe('sucesso');
    expect(mensagens[3].tipo).toBe('info');
  });
});

