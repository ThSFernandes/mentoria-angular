import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const usuario = authService.obterUsuarioAtual();
    
    if (!usuario) {
      router.navigate(['/login']);
      return false;
    }

    const temPermissao = usuario.roles?.some(role => allowedRoles.includes(role));
    
    if (!temPermissao) {
      router.navigate(['/home']);
      return false;
    }

    return true;
  };
};

