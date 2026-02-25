import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['register', 'isAuthenticated']);

    await TestBed.configureTestingModule({
      declarations: [RegisterComponent],
      imports: [ReactiveFormsModule, RouterTestingModule],
      providers: [
        FormBuilder,
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar o formulário com campos vazios', () => {
    expect(component.registerForm).toBeDefined();
    expect(component.registerForm.get('username')?.value).toBe('');
    expect(component.registerForm.get('email')?.value).toBe('');
    expect(component.registerForm.get('password')?.value).toBe('');
    expect(component.registerForm.get('confirmPassword')?.value).toBe('');
  });

  it('deve inicializar com mensagens vazias e isLoading false', () => {
    expect(component.errorMessage).toBe('');
    expect(component.successMessage).toBe('');
    expect(component.isLoading).toBeFalse();
  });

  describe('ngOnInit', () => {
    it('deve redirecionar para home se já estiver autenticado', () => {
      authService.isAuthenticated.and.returnValue(true);
      
      component.ngOnInit();
      
      expect(router.navigate).toHaveBeenCalledWith(['/home']);
    });

    it('não deve redirecionar se não estiver autenticado', () => {
      authService.isAuthenticated.and.returnValue(false);
      
      component.ngOnInit();
      
      expect(router.navigate).not.toHaveBeenCalled();
    });
  });

  describe('Validações de formulário', () => {
    it('deve invalidar formulário quando username está vazio', () => {
      component.registerForm.patchValue({
        username: '',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.invalid).toBeTrue();
      expect(component.registerForm.get('username')?.errors?.['required']).toBeTruthy();
    });

    it('deve invalidar formulário quando username tem menos de 3 caracteres', () => {
      component.registerForm.patchValue({
        username: 'ab',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.get('username')?.errors?.['minlength']).toBeTruthy();
    });

    it('deve invalidar formulário quando username tem mais de 50 caracteres', () => {
      const longUsername = 'a'.repeat(51);
      component.registerForm.patchValue({
        username: longUsername,
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.get('username')?.errors?.['maxlength']).toBeTruthy();
    });

    it('deve invalidar formulário quando email está vazio', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: '',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.get('email')?.errors?.['required']).toBeTruthy();
    });

    it('deve invalidar formulário quando email é inválido', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'email-invalido',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.get('email')?.errors?.['email']).toBeTruthy();
    });

    it('deve invalidar formulário quando password está vazio', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: '',
        confirmPassword: ''
      });
      
      expect(component.registerForm.get('password')?.errors?.['required']).toBeTruthy();
    });

    it('deve invalidar formulário quando password tem menos de 6 caracteres', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: '12345',
        confirmPassword: '12345'
      });
      
      expect(component.registerForm.get('password')?.errors?.['minlength']).toBeTruthy();
    });

    it('deve invalidar formulário quando confirmPassword está vazio', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: ''
      });
      
      expect(component.registerForm.get('confirmPassword')?.errors?.['required']).toBeTruthy();
    });

    it('deve invalidar formulário quando senhas não coincidem', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password456'
      });
      
      expect(component.registerForm.errors?.['passwordMismatch']).toBeTruthy();
      expect(component.registerForm.get('confirmPassword')?.errors?.['passwordMismatch']).toBeTruthy();
    });

    it('deve validar formulário quando todos os campos estão corretos', () => {
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      expect(component.registerForm.valid).toBeTrue();
    });
  });

  describe('Getters de controles', () => {
    it('deve retornar usernameControl corretamente', () => {
      expect(component.usernameControl).toBe(component.registerForm.get('username'));
    });

    it('deve retornar emailControl corretamente', () => {
      expect(component.emailControl).toBe(component.registerForm.get('email'));
    });

    it('deve retornar passwordControl corretamente', () => {
      expect(component.passwordControl).toBe(component.registerForm.get('password'));
    });

    it('deve retornar confirmPasswordControl corretamente', () => {
      expect(component.confirmPasswordControl).toBe(component.registerForm.get('confirmPassword'));
    });
  });

  describe('Getters de validação', () => {
    it('deve retornar false para usernameInvalid quando campo é válido', () => {
      component.registerForm.patchValue({ username: 'testuser' });
      component.registerForm.get('username')?.markAsTouched();
      
      expect(component.usernameInvalid).toBeFalse();
    });

    it('deve retornar true para usernameInvalid quando campo é inválido e tocado', () => {
      component.registerForm.patchValue({ username: '' });
      component.registerForm.get('username')?.markAsTouched();
      
      expect(component.usernameInvalid).toBeTrue();
    });

    it('deve retornar false para emailInvalid quando campo é válido', () => {
      component.registerForm.patchValue({ email: 'test@example.com' });
      component.registerForm.get('email')?.markAsTouched();
      
      expect(component.emailInvalid).toBeFalse();
    });

    it('deve retornar true para emailInvalid quando campo é inválido e tocado', () => {
      component.registerForm.patchValue({ email: 'email-invalido' });
      component.registerForm.get('email')?.markAsTouched();
      
      expect(component.emailInvalid).toBeTrue();
    });

    it('deve retornar false para passwordInvalid quando campo é válido', () => {
      component.registerForm.patchValue({ password: 'password123' });
      component.registerForm.get('password')?.markAsTouched();
      
      expect(component.passwordInvalid).toBeFalse();
    });

    it('deve retornar true para passwordInvalid quando campo é inválido e tocado', () => {
      component.registerForm.patchValue({ password: '123' });
      component.registerForm.get('password')?.markAsTouched();
      
      expect(component.passwordInvalid).toBeTrue();
    });

    it('deve retornar false para confirmPasswordInvalid quando campo é válido', () => {
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password123'
      });
      component.registerForm.get('confirmPassword')?.markAsTouched();
      
      expect(component.confirmPasswordInvalid).toBeFalse();
    });

    it('deve retornar true para confirmPasswordInvalid quando senhas não coincidem', () => {
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password456'
      });
      component.registerForm.get('confirmPassword')?.markAsTouched();
      
      expect(component.confirmPasswordInvalid).toBeTrue();
    });
  });

  describe('onSubmit', () => {
    it('não deve submeter quando formulário é inválido', () => {
      component.registerForm.patchValue({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      
      component.onSubmit();
      
      expect(authService.register).not.toHaveBeenCalled();
      expect(component.isLoading).toBeFalse();
    });

    it('deve marcar todos os campos como tocados quando formulário é inválido', () => {
      component.registerForm.patchValue({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
      
      component.onSubmit();
      
      expect(component.registerForm.get('username')?.touched).toBeTrue();
      expect(component.registerForm.get('email')?.touched).toBeTrue();
      expect(component.registerForm.get('password')?.touched).toBeTrue();
      expect(component.registerForm.get('confirmPassword')?.touched).toBeTrue();
    });

    it('deve chamar authService.register quando formulário é válido', () => {
      authService.register.and.returnValue(of(true));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(authService.register).toHaveBeenCalledWith('testuser', 'test@example.com', 'password123');
    });

    it('deve definir isLoading como true durante o registro', () => {
      authService.register.and.returnValue(of(true));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.isLoading).toBeTrue();
    });

    it('deve limpar mensagens de erro e sucesso ao iniciar registro', () => {
      authService.register.and.returnValue(of(true));
      component.errorMessage = 'Erro anterior';
      component.successMessage = 'Sucesso anterior';
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.errorMessage).toBe('');
      expect(component.successMessage).toBe('');
    });

    it('deve exibir mensagem de sucesso e redirecionar quando registro é bem-sucedido', (done) => {
      authService.register.and.returnValue(of(true));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      setTimeout(() => {
        expect(component.successMessage).toBe('Registro realizado com sucesso! Redirecionando...');
        expect(component.isLoading).toBeFalse();
        expect(router.navigate).toHaveBeenCalledWith(['/home']);
        done();
      }, 1600);
    });

    it('deve exibir mensagem de erro quando registro falha', () => {
      authService.register.and.returnValue(of(false));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.errorMessage).toBe('Erro ao realizar registro. Tente novamente.');
      expect(component.isLoading).toBeFalse();
      expect(router.navigate).not.toHaveBeenCalled();
    });

    it('deve tratar erro com mensagem de string do backend', () => {
      const errorResponse = { error: 'Username já está em uso' };
      authService.register.and.returnValue(throwError(() => errorResponse));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.errorMessage).toBe('Username já está em uso');
      expect(component.isLoading).toBeFalse();
    });

    it('deve tratar erro com mensagem padrão quando error.error não é string', () => {
      const errorResponse = { error: { message: 'Erro complexo' } };
      authService.register.and.returnValue(throwError(() => errorResponse));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.errorMessage).toBe('Erro ao realizar registro. Tente novamente.');
      expect(component.isLoading).toBeFalse();
    });

    it('deve tratar erro quando não há error.error', () => {
      authService.register.and.returnValue(throwError(() => new Error('Erro de rede')));
      
      component.registerForm.patchValue({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      component.onSubmit();
      
      expect(component.errorMessage).toBe('Erro ao realizar registro. Tente novamente.');
      expect(component.isLoading).toBeFalse();
    });
  });

  describe('passwordMatchValidator', () => {
    it('deve validar corretamente quando senhas coincidem', () => {
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password123'
      });
      
      // Força a validação
      component.registerForm.updateValueAndValidity();
      
      expect(component.registerForm.errors).toBeNull();
      expect(component.registerForm.get('confirmPassword')?.errors).toBeNull();
    });

    it('deve invalidar quando senhas não coincidem', () => {
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password456'
      });
      
      // Força a validação
      component.registerForm.updateValueAndValidity();
      
      expect(component.registerForm.errors?.['passwordMismatch']).toBeTruthy();
      expect(component.registerForm.get('confirmPassword')?.errors?.['passwordMismatch']).toBeTruthy();
    });

    it('deve remover erro quando senhas passam a coincidir', () => {
      // Primeiro define senhas diferentes
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password456'
      });
      component.registerForm.updateValueAndValidity();
      
      expect(component.registerForm.errors?.['passwordMismatch']).toBeTruthy();
      
      // Depois corrige para senhas iguais
      component.registerForm.patchValue({
        password: 'password123',
        confirmPassword: 'password123'
      });
      component.registerForm.updateValueAndValidity();
      
      expect(component.registerForm.errors).toBeNull();
    });
  });
});

