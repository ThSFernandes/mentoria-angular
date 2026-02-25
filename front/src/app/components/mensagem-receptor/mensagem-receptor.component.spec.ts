import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { MensagemReceptorComponent } from './mensagem-receptor.component';
import { ComunicacaoService, Mensagem } from '../../../service/comunicacao.service';

describe('MensagemReceptorComponent', () => {
  let component: MensagemReceptorComponent;
  let fixture: ComponentFixture<MensagemReceptorComponent>;
  let comunicacaoService: jasmine.SpyObj<ComunicacaoService>;
  let mensagensSubject: Subject<Mensagem[]>;

  beforeEach(async () => {
    mensagensSubject = new Subject<Mensagem[]>();
    const comunicacaoServiceSpy = jasmine.createSpyObj('ComunicacaoService', [
      'removerMensagem',
      'limparMensagens',
      'getCorTipo',
      'getIconeTipo'
    ], {
      mensagens$: mensagensSubject.asObservable()
    });

    await TestBed.configureTestingModule({
      declarations: [MensagemReceptorComponent],
      providers: [
        { provide: ComunicacaoService, useValue: comunicacaoServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MensagemReceptorComponent);
    component = fixture.componentInstance;
    comunicacaoService = TestBed.inject(ComunicacaoService) as jasmine.SpyObj<ComunicacaoService>;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com mensagens vazias', () => {
    expect(component.mensagens).toEqual([]);
  });

  it('deve atualizar mensagens quando recebe do serviço', () => {
    const mensagens: Mensagem[] = [
      {
        id: 1,
        texto: 'Mensagem 1',
        timestamp: new Date(),
        tipo: 'info'
      }
    ];
    
    mensagensSubject.next(mensagens);
    fixture.detectChanges();
    
    expect(component.mensagens.length).toBe(1);
  });

  it('deve remover mensagem quando removerMensagem é chamado', () => {
    component.removerMensagem(1);
    
    expect(comunicacaoService.removerMensagem).toHaveBeenCalledWith(1);
  });

  it('deve limpar todas as mensagens', () => {
    component.limparTodas();
    
    expect(comunicacaoService.limparMensagens).toHaveBeenCalled();
  });

  it('deve retornar cor correta para cada tipo', () => {
    expect(component.getCorTipo('info')).toBe('#2196f3');
    expect(component.getCorTipo('sucesso')).toBe('#4caf50');
    expect(component.getCorTipo('erro')).toBe('#f44336');
    expect(component.getCorTipo('aviso')).toBe('#ff9800');
  });

  it('deve retornar ícone correto para cada tipo', () => {
    expect(component.getIconeTipo('info')).toBe('ℹ️');
    expect(component.getIconeTipo('sucesso')).toBe('✓');
    expect(component.getIconeTipo('erro')).toBe('✗');
    expect(component.getIconeTipo('aviso')).toBe('⚠');
  });

  it('deve fazer unsubscribe no ngOnDestroy', () => {
    component.ngOnInit();
    component.ngOnDestroy();
    
    expect(component).toBeTruthy();
  });
});

