import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { MensagemEmissorComponent } from './mensagem-emissor.component';
import { ComunicacaoService } from '../../../service/comunicacao.service';

describe('MensagemEmissorComponent', () => {
  let component: MensagemEmissorComponent;
  let fixture: ComponentFixture<MensagemEmissorComponent>;
  let comunicacaoService: jasmine.SpyObj<ComunicacaoService>;

  beforeEach(async () => {
    const comunicacaoServiceSpy = jasmine.createSpyObj('ComunicacaoService', ['enviarMensagem']);

    await TestBed.configureTestingModule({
      declarations: [MensagemEmissorComponent],
      imports: [FormsModule],
      providers: [
        { provide: ComunicacaoService, useValue: comunicacaoServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MensagemEmissorComponent);
    component = fixture.componentInstance;
    comunicacaoService = TestBed.inject(ComunicacaoService) as jasmine.SpyObj<ComunicacaoService>;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com valores padrão', () => {
    expect(component.novaMensagem).toBe('');
    expect(component.tipoMensagem).toBe('info');
  });

  it('deve enviar mensagem quando enviarMensagem é chamado com texto válido', () => {
    component.novaMensagem = 'Mensagem de teste';
    component.tipoMensagem = 'sucesso';
    
    component.enviarMensagem();
    
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith('Mensagem de teste', 'sucesso');
    expect(component.novaMensagem).toBe('');
  });

  it('não deve enviar mensagem quando texto está vazio', () => {
    component.novaMensagem = '   ';
    
    component.enviarMensagem();
    
    expect(comunicacaoService.enviarMensagem).not.toHaveBeenCalled();
  });

  it('deve enviar mensagem rápida com tipo correto', () => {
    component.enviarMensagemRapida('sucesso');
    
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith(
      'Operação realizada com sucesso!',
      'sucesso'
    );
  });

  it('deve enviar mensagens rápidas corretas para cada tipo', () => {
    component.enviarMensagemRapida('info');
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith(
      'Esta é uma mensagem informativa!',
      'info'
    );

    component.enviarMensagemRapida('erro');
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith(
      'Ocorreu um erro na operação!',
      'erro'
    );

    component.enviarMensagemRapida('aviso');
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith(
      'Atenção: Esta é uma mensagem de aviso!',
      'aviso'
    );
  });
});

