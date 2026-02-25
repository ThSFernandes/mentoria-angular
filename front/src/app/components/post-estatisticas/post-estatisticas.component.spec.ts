import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostEstatisticasComponent } from './post-estatisticas.component';
import { Post } from '../../../models/post';

describe('PostEstatisticasComponent', () => {
  let component: PostEstatisticasComponent;
  let fixture: ComponentFixture<PostEstatisticasComponent>;

  const mockPostPiloto: Post = {
    id: '1',
    titulo: 'Piloto Teste',
    imagem: 'test.jpg',
    tipo: 'piloto',
    produtor: 'Ferrari',
    genero: 'Brasileiro',
    ano: 1995,
    duracao: '10 vitórias',
    nota: 5
  };

  const mockPostEquipe: Post = {
    id: '2',
    titulo: 'Equipe Teste',
    imagem: 'test.jpg',
    tipo: 'equipe',
    produtor: 'Ferrari',
    genero: 'Italiana',
    ano: 1950,
    duracao: '245 vitórias',
    nota: 5
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostEstatisticasComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PostEstatisticasComponent);
    component = fixture.componentInstance;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar estatisticas no ngOnInit para piloto', () => {
    component.post = mockPostPiloto;
    component.ngOnInit();
    
    expect(component.estatisticas.tipo).toBe('piloto');
    expect(component.estatisticas.nota).toBe(5);
    expect(component.estatisticas.ano).toBe(1995);
    expect(component.estatisticas.produtor).toBe('Ferrari');
    expect(component.estatisticas.nacionalidade).toBe('Brasileiro');
    expect(component.estatisticas.vitorias).toBe('10 vitórias');
  });

  it('deve inicializar estatisticas no ngOnInit para equipe', () => {
    component.post = mockPostEquipe;
    component.ngOnInit();
    
    expect(component.estatisticas.tipo).toBe('equipe');
    expect(component.estatisticas.produtor).toBe('Ferrari');
  });

  it('deve retornar cor verde para nota >= 4', () => {
    expect(component.getCorNota(4)).toBe('#4caf50');
    expect(component.getCorNota(5)).toBe('#4caf50');
  });

  it('deve retornar cor laranja para nota >= 3 e < 4', () => {
    expect(component.getCorNota(3)).toBe('#ff9800');
    expect(component.getCorNota(3.5)).toBe('#ff9800');
  });

  it('deve retornar cor vermelha para nota < 3', () => {
    expect(component.getCorNota(1)).toBe('#f44336');
    expect(component.getCorNota(2)).toBe('#f44336');
  });

  it('deve retornar ícone correto para tipo piloto', () => {
    expect(component.getIconeTipo('piloto')).toBe('👤');
  });

  it('deve retornar ícone correto para tipo equipe', () => {
    expect(component.getIconeTipo('equipe')).toBe('🏎️');
  });

  it('deve retornar ícone padrão para tipo desconhecido', () => {
    expect(component.getIconeTipo('desconhecido')).toBe('❓');
  });

  it('deve retornar label "Equipe" para piloto', () => {
    component.post = mockPostPiloto;
    expect(component.getLabelProdutor()).toBe('Equipe');
  });

  it('deve retornar label "Fabricante" para equipe', () => {
    component.post = mockPostEquipe;
    expect(component.getLabelProdutor()).toBe('Fabricante');
  });

  it('deve retornar label "Nascimento" para piloto', () => {
    component.post = mockPostPiloto;
    expect(component.getLabelAno()).toBe('Nascimento');
  });

  it('deve retornar label "Fundação" para equipe', () => {
    component.post = mockPostEquipe;
    expect(component.getLabelAno()).toBe('Fundação');
  });

  it('deve usar valores padrão quando campos estão vazios', () => {
    const postVazio: Post = {
      id: '3',
      titulo: 'Teste',
      imagem: 'test.jpg'
    };
    
    component.post = postVazio;
    component.ngOnInit();
    
    expect(component.estatisticas.tipo).toBe('Não especificado');
    expect(component.estatisticas.nota).toBe(0);
    expect(component.estatisticas.ano).toBeNull();
  });
});

