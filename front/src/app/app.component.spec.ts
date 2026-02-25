import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { FormsModule } from '@angular/forms';
import { PostComponent } from './components/post/post.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MenuComponent } from './components/menu/menu.component';
import { AngularLogoComponent } from './components/angular-logo/angular-logo.component';
import { FooterComponent } from './components/footer/footer.component';


describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent,
        PostComponent,
        MenuComponent,
        FooterComponent,
       AngularLogoComponent
      ],
      imports: [FormsModule, RouterTestingModule],

    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });
});
