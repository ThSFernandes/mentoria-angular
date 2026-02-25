import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { Post } from '../../models/post';
import { of, throwError } from 'rxjs';
import { BuscarPostService } from '../../../service/buscar-post.service';
import { RouterTestingModule } from '@angular/router/testing';
import { AngularLogoComponent } from '../../angular-logo/angular-logo.component';
import { PostComponent } from '../post/post.component';
import { FormsModule } from '@angular/forms';
import { NovoPostComponent } from '../novo-post/novo-post.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let buscarPostService: jasmine.SpyObj<BuscarPostService>;

  const mockEquipes: Post[] = [
    { id: '1', titulo: 'Teste', imagem: 'img.jpg', tipo: 'equipe' }
  ];

  beforeEach(async () => {
    const buscarPostServiceSpy = jasmine.createSpyObj('BuscarPostService', ['listarPosts']);

    await TestBed.configureTestingModule({
      declarations: [HomeComponent, AngularLogoComponent, PostComponent, NovoPostComponent],
      imports: [RouterTestingModule, FormsModule],
      providers: [
        { provide: BuscarPostService, useValue: buscarPostServiceSpy }
      ]
    }).compileComponents();

    buscarPostService = TestBed.inject(BuscarPostService) as jasmine.SpyObj<BuscarPostService>;
    buscarPostService.listarPosts.and.returnValue(of(mockEquipes));

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // chama ngOnInit
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar a lista de equipes', () => {
    expect(component.equipes.length).toBe(1);
    expect(component.equipes[0].titulo).toBe('Teste');
  });

  it('deve renderizar o título da seção corretamente', () => {
    const titulo = fixture.nativeElement.querySelector('h2');
    expect(titulo.textContent).toContain('Formula 1');
  });

  it('deve inicializar com modal fechado', () => {
    expect(component.mostrarModal).toBeFalse();
  });

  it('deve abrir o modal', () => {
    component.abrirModal();
    expect(component.mostrarModal).toBeTrue();
  });

  it('deve fechar o modal', () => {
    component.mostrarModal = true;
    component.fecharModal();
    expect(component.mostrarModal).toBeFalse();
  });

  it('deve atualizar lista e fechar modal', () => {
    const novoPost: Post = { id: '2', titulo: 'Nova Equipe', imagem: 'img2.jpg', tipo: 'equipe' };
    component.equipes = [...mockEquipes];
    
    component.atualizarLista(novoPost);

    expect(component.equipes.length).toBe(2);
    expect(component.equipes[1]).toEqual(novoPost);
    expect(component.mostrarModal).toBeFalse();
  });

  it('deve chamar listarPosts no ngOnInit', () => {
    expect(buscarPostService.listarPosts).toHaveBeenCalled();
  });

  it('deve tratar erro ao carregar posts', () => {
    buscarPostService.listarPosts.and.returnValue(throwError(() => new Error('Erro de rede')));
    
    const consoleSpy = spyOn(console, 'error');
    component.ngOnInit();
    
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('deve renderizar o botão de novo post', () => {
    const botao = fixture.nativeElement.querySelector('.btn-novo-post');
    expect(botao).toBeTruthy();
    expect(botao.textContent).toContain('Novo Post');
  });

  it('deve abrir modal ao clicar no botão novo post', () => {
    const botao = fixture.nativeElement.querySelector('.btn-novo-post') as HTMLButtonElement;
    botao.click();
    fixture.detectChanges();
    expect(component.mostrarModal).toBeTrue();
  });
});
