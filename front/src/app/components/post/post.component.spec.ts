import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { PostComponent } from './post.component';

describe('PostComponent', () => {
  let component: PostComponent;
  let fixture: ComponentFixture<PostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostComponent],
      imports: [FormsModule], // necessário pro ngModel
    }).compileComponents();

    fixture = TestBed.createComponent(PostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir o título e a imagem corretamente', () => {
    component.titulo = 'Post de Teste';
    component.imagem = 'imagem-teste.jpg';
    fixture.detectChanges();

    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    const titulo: HTMLElement = fixture.nativeElement.querySelector('h3');

    expect(img.src).toContain('imagem-teste.jpg');
    expect(titulo.textContent).toContain('Post de Teste');
  });

  it('deve adicionar um novo comentário quando o botão é clicado', () => {
    component.novoComentario = 'Comentário de teste';
    // usar o querySelector para pegar o input
    const botao: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    botao.click();
    fixture.detectChanges();

    expect(component.comentarios.length).toBe(1);
    expect(component.comentarios[0]).toBe('Comentário de teste');
  });

  it('não deve adicionar comentário se o campo estiver vazio', () => {
    component.novoComentario = ' ';
    const botao: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    botao.click();
    fixture.detectChanges();

    expect(component.comentarios.length).toBe(0);
  });

  it('deve renderizar os comentários na tela', () => {
    component.comentarios = ['Primeiro comentário', 'Segundo comentário'];
    fixture.detectChanges();

    const comentarios = fixture.nativeElement.querySelectorAll('.comentario');

    expect(comentarios.length).toBe(2);
    expect(comentarios[0].textContent).toContain('Primeiro comentário');
    expect(comentarios[1].textContent).toContain('Segundo comentário');
  });

it ('deve marcar o campo como inválido se tentar adicionar comentário vazio', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    component.novoComentario = input.value = '';
    component.adicionarComentario();
    expect(component.campoInvalido).toBeTrue();
  });

  it('deve verificar se tem comentário antes de salvar', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    component.novoComentario = input.value = '';

    component.adicionarComentario();
    expect(component.comentarios.length).toBe(0);
  });

  it('deve limpar o campo após enviar um comentário', async () => {
  const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
  input.value = 'Novo comentário';
  input.dispatchEvent(new Event('input'));
  fixture.detectChanges();
  await fixture.whenStable(); // espera o ngModel atualizar, por causa do evento do botão ser assíncrono

  const botao: HTMLButtonElement = fixture.nativeElement.querySelector('button');
  botao.click();
  fixture.detectChanges();
  await fixture.whenStable(); //espera o Angular sincronizar o input

  expect(component.novoComentario).toBe('');
  expect(input.value).toBe('');
});

});
