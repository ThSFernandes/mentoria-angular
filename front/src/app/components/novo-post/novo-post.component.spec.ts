import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NovoPostComponent } from './novo-post.component';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post';

describe('NovoPostComponent', () => {
  let component: NovoPostComponent;
  let fixture: ComponentFixture<NovoPostComponent>;
  let buscarPostService: jasmine.SpyObj<BuscarPostService>;

  const mockPosts: Post[] = [
    { id: '1', titulo: 'Equipe 1', imagem: 'img1.jpg' },
    { id: '2', titulo: 'Equipe 2', imagem: 'img2.jpg' }
  ];

  beforeEach(async () => {
    const buscarPostServiceSpy = jasmine.createSpyObj('BuscarPostService', ['listarPosts', 'criarPost']);

    await TestBed.configureTestingModule({
      declarations: [NovoPostComponent],
      imports: [FormsModule],
      providers: [
        { provide: BuscarPostService, useValue: buscarPostServiceSpy }
      ]
    }).compileComponents();

    buscarPostService = TestBed.inject(BuscarPostService) as jasmine.SpyObj<BuscarPostService>;
    buscarPostService.listarPosts.and.returnValue(of(mockPosts));

    fixture = TestBed.createComponent(NovoPostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com tipo não selecionado', () => {
    expect(component.tipoSelecionado).toBeNull();
    expect(component.mostrarFormulario).toBeFalse();
  });

  it('deve selecionar tipo piloto', () => {
    component.selecionarTipo('piloto');
    expect(component.tipoSelecionado).toBe('piloto');
    expect(component.novoPost.tipo).toBe('piloto');
    expect(component.mostrarFormulario).toBeTrue();
  });

  it('deve selecionar tipo equipe', () => {
    component.selecionarTipo('equipe');
    expect(component.tipoSelecionado).toBe('equipe');
    expect(component.novoPost.tipo).toBe('equipe');
    expect(component.mostrarFormulario).toBeTrue();
  });

  it('deve voltar para seleção de tipo', () => {
    component.selecionarTipo('piloto');
    component.voltarSelecao();
    expect(component.tipoSelecionado).toBeNull();
    expect(component.mostrarFormulario).toBeFalse();
    expect(component.novoPost.tipo).toBeUndefined();
  });

  it('deve validar campos corretamente para equipe', () => {
    component.novoPost = {
      id: '',
      titulo: 'Red Bull Racing',
      imagem: 'img.jpg',
      tipo: 'equipe',
      produtor: 'Red Bull',
      genero: 'Áustria',
      ano: 2005,
      duracao: '116 vitórias',
      nota: 5,
      descricao: 'Descrição teste'
    };

    expect(component.validarCampos()).toBeTrue();
  });

  it('deve validar campos corretamente para piloto', () => {
    const anoAtual = new Date().getFullYear();
    component.novoPost = {
      id: '',
      titulo: 'Max Verstappen',
      imagem: 'img.jpg',
      tipo: 'piloto',
      produtor: 'Red Bull Racing',
      genero: 'Holanda',
      ano: 1997,
      duracao: '60 vitórias',
      nota: 5,
      descricao: 'Descrição teste'
    };

    expect(component.validarCampos()).toBeTrue();
  });

  it('deve invalidar se título estiver vazio', () => {
    component.novoPost.titulo = '';
    component.novoPost.imagem = 'img.jpg';
    component.novoPost.ano = 2005;
    component.novoPost.nota = 5;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.titulo).toBeTrue();
  });

  it('deve invalidar se imagem estiver vazia', () => {
    component.novoPost.titulo = 'Teste';
    component.novoPost.imagem = '';
    component.novoPost.ano = 2005;
    component.novoPost.nota = 5;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.imagem).toBeTrue();
  });

  it('deve invalidar ano inválido para equipe', () => {
    component.novoPost.tipo = 'equipe';
    component.novoPost.titulo = 'Teste';
    component.novoPost.imagem = 'img.jpg';
    component.novoPost.ano = 1800; // Antes de 1900
    component.novoPost.nota = 5;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.ano).toBeTrue();
  });

  it('deve invalidar ano inválido para piloto (muito novo)', () => {
    const anoAtual = new Date().getFullYear();
    component.novoPost.tipo = 'piloto';
    component.novoPost.titulo = 'Teste';
    component.novoPost.imagem = 'img.jpg';
    component.novoPost.ano = anoAtual - 10; // Menos de 16 anos
    component.novoPost.nota = 5;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.ano).toBeTrue();
  });

  it('deve invalidar nota fora do range (menor que 1)', () => {
    component.novoPost.titulo = 'Teste';
    component.novoPost.imagem = 'img.jpg';
    component.novoPost.ano = 2005;
    component.novoPost.nota = 0;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.nota).toBeTrue();
  });

  it('deve invalidar nota fora do range (maior que 5)', () => {
    component.novoPost.titulo = 'Teste';
    component.novoPost.imagem = 'img.jpg';
    component.novoPost.ano = 2005;
    component.novoPost.nota = 6;
    expect(component.validarCampos()).toBeFalse();
    expect(component.errors.nota).toBeTrue();
  });

  it('deve salvar post e emitir eventos', () => {
    const novoPost: Post = {
      id: '',
      titulo: 'Nova Equipe',
      imagem: 'img.jpg',
      tipo: 'equipe',
      produtor: 'Fabricante',
      genero: 'País',
      ano: 2020,
      duracao: '10 vitórias',
      nota: 4,
      descricao: 'Descrição'
    };

    component.novoPost = novoPost;
    buscarPostService.criarPost.and.returnValue(of({ ...novoPost, id: '3' }));

    spyOn(component.postAdicionado, 'emit');
    spyOn(component.fechar, 'emit');

    component.salvar();

    expect(buscarPostService.listarPosts).toHaveBeenCalled();
    expect(buscarPostService.criarPost).toHaveBeenCalled();
    expect(component.postAdicionado.emit).toHaveBeenCalled();
    expect(component.fechar.emit).toHaveBeenCalled();
  });

  it('não deve salvar se validação falhar', () => {
    component.novoPost.titulo = '';
    buscarPostService.criarPost.and.returnValue(of({} as Post));

    component.salvar();

    expect(buscarPostService.criarPost).not.toHaveBeenCalled();
  });

  it('deve emitir evento fechar ao cancelar', () => {
    spyOn(component.fechar, 'emit');
    component.cancelar();
    expect(component.fechar.emit).toHaveBeenCalled();
  });

  it('deve gerar ID correto ao salvar', () => {
    component.novoPost = {
      id: '',
      titulo: 'Teste',
      imagem: 'img.jpg',
      tipo: 'equipe',
      ano: 2005,
      nota: 5
    };

    buscarPostService.criarPost.and.returnValue(of({ ...component.novoPost, id: '3' }));

    component.salvar();

    expect(component.novoPost.id).toBe('3');
  });
});
