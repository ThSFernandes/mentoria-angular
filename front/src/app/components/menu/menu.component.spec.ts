import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuComponent } from './menu.component';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MenuComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve renderizar o elemento nav com a classe menu', () => {
    const nav = fixture.nativeElement.querySelector('nav.menu');
    expect(nav).toBeTruthy();
  });

  it('deve conter o título "Monitoria" no menu', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Monitoria');
  });
});
