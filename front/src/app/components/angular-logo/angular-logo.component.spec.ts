import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AngularLogoComponent } from './angular-logo.component';

describe('AngularLogoComponent', () => {
  let component: AngularLogoComponent;
  let fixture: ComponentFixture<AngularLogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AngularLogoComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AngularLogoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve renderizar o logo do Angular', () => {
    const logo = fixture.nativeElement.querySelector('img, svg');
    expect(logo).toBeTruthy();
  });

  it('deve ter o src e alt corretos se usar <img>', () => {
    const img: HTMLImageElement = fixture.nativeElement.querySelector('img');
    if (img) {
      expect(img.src).toContain('angular.svg');
      expect(img.alt).toBe('Angular Logo');
    }
  });

  it('deve aplicar a classe de animação corretamente', () => {
    const el: HTMLElement = fixture.nativeElement.querySelector('.angular-logo');
    expect(el).toBeTruthy();
    expect(el.classList.contains('angular-logo')).toBeTrue();
  });
});
