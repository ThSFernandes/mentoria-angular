import { TestBed } from '@angular/core/testing';
import { CanActivateFn, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthService } from '../service/auth.service';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  let guard: CanActivateFn;
  let authService: jasmine.SpyObj<AuthService>;
  let router: Router;
  let mockRoute: any;
  let mockState: any;

  beforeEach(() => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['isAuthenticated']);

    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy }
      ]
    });

    guard = authGuard;
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);

    mockRoute = {
      params: {},
      queryParams: {},
      data: {},
      fragment: null,
      routeConfig: null,
      url: []
    };

    mockState = {
      url: '/home',
      root: null,
      queryParams: {},
      params: {},
      fragment: null,
      data: {},
      outlet: '',
      component: null,
      routeConfig: null,
      firstChild: null,
      children: [],
      parent: null,
      paramMap: null,
      queryParamMap: null,
      pathFromRoot: []
    };

    spyOn(router, 'navigate');
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('deve permitir acesso quando usuário está autenticado', () => {
    authService.isAuthenticated.and.returnValue(true);

    const result = guard(mockRoute, mockState);

    expect(result).toBeTrue();
    expect(authService.isAuthenticated).toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('deve negar acesso e redirecionar para login quando usuário não está autenticado', () => {
    authService.isAuthenticated.and.returnValue(false);

    const result = guard(mockRoute, mockState);

    expect(result).toBeFalse();
    expect(authService.isAuthenticated).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
    expect(router.navigate).toHaveBeenCalledTimes(1);
  });

  it('deve chamar isAuthenticated do AuthService', () => {
    authService.isAuthenticated.and.returnValue(true);

    guard(mockRoute, mockState);

    expect(authService.isAuthenticated).toHaveBeenCalled();
  });

  it('deve retornar true quando autenticado e não navegar', () => {
    authService.isAuthenticated.and.returnValue(true);
    mockState.url = '/post/1';

    const result = guard(mockRoute, mockState);

    expect(result).toBeTrue();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('deve retornar false quando não autenticado e navegar para login', () => {
    authService.isAuthenticated.and.returnValue(false);
    mockState.url = '/post/1';

    const result = guard(mockRoute, mockState);

    expect(result).toBeFalse();
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
    expect(router.navigate).toHaveBeenCalledTimes(1);
  });

  it('deve funcionar com diferentes rotas quando autenticado', () => {
    authService.isAuthenticated.and.returnValue(true);
    const routes = ['/home', '/post/1', '/post/2', '/equipes'];

    routes.forEach(route => {
      mockState.url = route;
      const result = guard(mockRoute, mockState);
      expect(result).toBeTrue();
      expect(router.navigate).not.toHaveBeenCalled();
    });
  });

  it('deve redirecionar para login com diferentes rotas quando não autenticado', () => {
    authService.isAuthenticated.and.returnValue(false);
    const routes = ['/home', '/post/1', '/post/2'];

    routes.forEach(route => {
      mockState.url = route;
      const result = guard(mockRoute, mockState);
      expect(result).toBeFalse();
    });

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
    expect(router.navigate).toHaveBeenCalledTimes(routes.length);
  });
});
