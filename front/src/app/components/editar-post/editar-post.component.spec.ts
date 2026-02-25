import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { EditarPostComponent } from './editar-post.component';
import { BuscarPostService } from '../../../../service/buscar-post.service';
import { ComunicacaoService } from '../../../service/comunicacao.service';
import { Post } from '../../../models/post';

describe('EditarPostComponent', () => {
  let component: EditarPostComponent;
  let fixture: ComponentFixture<EditarPostComponent>;
  let buscarPostService: jasmine.SpyObj<BuscarPostService>;
  let comunicacaoService: jasmine.SpyObj<ComunicacaoService>;

  const mockPost: Post = {
    id: '1',
    titulo: 'Post Teste',
    imagem: 'test.jpg',
    tipo: 'piloto',
    produtor: 'Ferrari',
    genero: 'Brasileiro',
    ano: 1995,
    duracao: '10 vitórias',
    nota: 5,
    descricao: 'Descrição teste'
  };

  beforeEach(async () => {
    const buscarPostServiceSpy = jasmine.createSpyObj('BuscarPostService', ['atualizarPost']);
    const comunicacaoServiceSpy = jasmine.createSpyObj('ComunicacaoService', ['enviarMensagem']);

    await TestBed.configureTestingModule({
      declarations: [EditarPostComponent],
      imports: [FormsModule],
      providers: [
        { provide: BuscarPostService, useValue: buscarPostServiceSpy },
        { provide: ComunicacaoService, useValue: comunicacaoServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditarPostComponent);
    component = fixture.componentInstance;
    buscarPostService = TestBed.inject(BuscarPostService) as jasmine.SpyObj<BuscarPostService>;
    comunicacaoService = TestBed.inject(ComunicacaoService) as jasmine.SpyObj<ComunicacaoService>;
    
    component.post = mockPost;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar postEditado com dados do post no ngOnInit', () => {
    component.ngOnInit();
    
    expect(component.postEditado.id).toBe(mockPost.id);
    expect(component.postEditado.titulo).toBe(mockPost.titulo);
    expect(component.postEditado.imagem).toBe(mockPost.imagem);
    expect(component.postEditado.tipo).toBe(mockPost.tipo);
  });

  it('deve validar campos corretamente', () => {
    component.postEditado.titulo = 'Título válido';
    component.postEditado.imagem = 'imagem.jpg';
    component.postEditado.ano = 1995;
    component.postEditado.nota = 5;
    
    expect(component.validarCampos()).toBeTrue();
    expect(component.errors.titulo).toBeFalse();
    expect(component.errors.imagem).toBeFalse();
  });

  it('deve marcar erro quando título está vazio', () => {
    component.postEditado.titulo = '';
    component.postEditado.imagem = 'imagem.jpg';
    
    component.validarCampos();
    
    expect(component.errors.titulo).toBeTrue();
    expect(component.validarCampos()).toBeFalse();
  });

  it('deve marcar erro quando imagem está vazia', () => {
    component.postEditado.titulo = 'Título';
    component.postEditado.imagem = '';
    
    component.validarCampos();
    
    expect(component.errors.imagem).toBeTrue();
  });

  it('deve marcar erro quando nota está fora do range', () => {
    component.postEditado.titulo = 'Título';
    component.postEditado.imagem = 'imagem.jpg';
    component.postEditado.nota = 6;
    
    component.validarCampos();
    
    expect(component.errors.nota).toBeTrue();
  });

  it('deve salvar post e emitir eventos quando válido', () => {
    spyOn(component.postAtualizado, 'emit');
    spyOn(component.fechar, 'emit');
    
    component.postEditado.titulo = 'Título válido';
    component.postEditado.imagem = 'imagem.jpg';
    component.postEditado.ano = 1995;
    component.postEditado.nota = 5;
    
    buscarPostService.atualizarPost.and.returnValue(of(mockPost));
    
    component.salvar();
    
    expect(buscarPostService.atualizarPost).toHaveBeenCalled();
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalled();
    expect(component.postAtualizado.emit).toHaveBeenCalledWith(mockPost);
    expect(component.fechar.emit).toHaveBeenCalled();
  });

  it('não deve salvar quando campos são inválidos', () => {
    component.postEditado.titulo = '';
    
    component.salvar();
    
    expect(buscarPostService.atualizarPost).not.toHaveBeenCalled();
  });

  it('deve tratar erro ao salvar', () => {
    component.postEditado.titulo = 'Título válido';
    component.postEditado.imagem = 'imagem.jpg';
    component.postEditado.ano = 1995;
    component.postEditado.nota = 5;
    
    buscarPostService.atualizarPost.and.returnValue(throwError(() => new Error('Erro')));
    spyOn(console, 'error');
    
    component.salvar();
    
    expect(comunicacaoService.enviarMensagem).toHaveBeenCalledWith(
      'Erro ao atualizar post. Tente novamente.',
      'erro'
    );
  });

  it('deve emitir fechar quando cancelar é chamado', () => {
    spyOn(component.fechar, 'emit');
    
    component.cancelar();
    
    expect(component.fechar.emit).toHaveBeenCalled();
  });
});

