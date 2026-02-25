import { TestBed } from '@angular/core/testing';
import { AuthService, User } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('isAuthenticated', () => {
    it('deve retornar false quando não há token no localStorage', () => {
      expect(service.isAuthenticated()).toBeFalse();
    });

    it('deve retornar true quando há token no localStorage', () => {
      localStorage.setItem('auth_token', 'fake-token');
      expect(service.isAuthenticated()).toBeTrue();
    });
  });

  describe('obterUsuarioAtual', () => {
    it('deve retornar null quando não há usuário no localStorage', () => {
      expect(service.obterUsuarioAtual()).toBeNull();
    });

    it('deve retornar o usuário quando existe no localStorage', () => {
      const usuario: User = { username: 'admin', email: 'admin@formula1.com', roles: ['admin'] };
      localStorage.setItem('current_user', JSON.stringify(usuario));
      expect(service.obterUsuarioAtual()).toEqual(usuario);
    });
  });

  describe('login', () => {
    it('deve fazer login com credenciais válidas (admin)', (done) => {
      service.login('admin', 'admin123').subscribe({
        next: (success) => {
          expect(success).toBeTrue();
          expect(service.isAuthenticated()).toBeTrue();
          expect(service.obterUsuarioAtual()?.username).toBe('admin');
          expect(service.obterUsuarioAtual()?.email).toBe('admin@formula1.com');
          expect(localStorage.getItem('auth_token')).toBe('fake-jwt-token');
          done();
        }
      });
    });

    it('deve fazer login com credenciais válidas (user)', (done) => {
      service.login('user', 'user123').subscribe({
        next: (success) => {
          expect(success).toBeTrue();
          expect(service.isAuthenticated()).toBeTrue();
          expect(service.obterUsuarioAtual()?.username).toBe('user');
          expect(service.obterUsuarioAtual()?.email).toBe('user@formula1.com');
          done();
        }
      });
    });

    it('não deve fazer login com credenciais inválidas', (done) => {
      service.login('invalid', 'password').subscribe({
        next: (success) => {
          expect(success).toBeFalse();
          expect(service.isAuthenticated()).toBeFalse();
          expect(service.obterUsuarioAtual()).toBeNull();
          expect(localStorage.getItem('auth_token')).toBeNull();
          done();
        }
      });
    });

    it('não deve fazer login com senha incorreta', (done) => {
      service.login('admin', 'wrongpassword').subscribe({
        next: (success) => {
          expect(success).toBeFalse();
          expect(service.isAuthenticated()).toBeFalse();
          done();
        }
      });
    });

    it('deve atualizar isAuthenticated$ após login bem-sucedido', (done) => {
      service.isAuthenticated$.subscribe(isAuth => {
        if (isAuth) {
          expect(isAuth).toBeTrue();
          done();
        }
      });

      service.login('admin', 'admin123').subscribe();
    });

    it('deve atualizar usuarioAtual$ após login bem-sucedido', (done) => {
      service.usuarioAtual$.subscribe(usuario => {
        if (usuario) {
          expect(usuario.username).toBe('admin');
          expect(usuario.email).toBe('admin@formula1.com');
          done();
        }
      });

      service.login('admin', 'admin123').subscribe();
    });
  });

  describe('logout', () => {
    beforeEach(() => {
      localStorage.setItem('auth_token', 'fake-token');
      localStorage.setItem('current_user', JSON.stringify({ username: 'admin', email: 'admin@formula1.com' }));
    });

    it('deve remover token e usuário do localStorage', () => {
      service.logout();
      expect(localStorage.getItem('auth_token')).toBeNull();
      expect(localStorage.getItem('current_user')).toBeNull();
    });

    it('deve atualizar isAuthenticated$ para false após logout', (done) => {
      service.login('admin', 'admin123').subscribe(() => {
        service.logout();
        
        service.isAuthenticated$.subscribe(isAuth => {
          if (!isAuth) {
            expect(isAuth).toBeFalse();
            done();
          }
        });
      });
    });

    it('deve atualizar usuarioAtual$ para null após logout', (done) => {
      service.login('admin', 'admin123').subscribe(() => {
        service.logout();
        
        service.usuarioAtual$.subscribe(usuario => {
          if (usuario === null) {
            expect(usuario).toBeNull();
            done();
          }
        });
      });
    });

    it('deve fazer isAuthenticated retornar false após logout', () => {
      service.logout();
      expect(service.isAuthenticated()).toBeFalse();
    });
  });

  describe('Observables', () => {
    it('isAuthenticated$ deve emitir valor inicial correto', (done) => {
      service.isAuthenticated$.subscribe(isAuth => {
        expect(isAuth).toBeFalse();
        done();
      });
    });

    it('usuarioAtual$ deve emitir null inicialmente', (done) => {
      service.usuarioAtual$.subscribe(usuario => {
        expect(usuario).toBeNull();
        done();
      });
    });
  });
});

