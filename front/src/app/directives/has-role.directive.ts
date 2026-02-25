import { Directive, Input, TemplateRef, ViewContainerRef, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appHasRole]',
  standalone: false
})
export class HasRoleDirective implements OnInit, OnDestroy {
  @Input() appHasRole: string | string[] = [];
  private subscription?: Subscription;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.verificarPermissao();
    // Observar mudanças no usuário autenticado
    this.subscription = this.authService.usuarioAtual$.subscribe(() => {
      this.verificarPermissao();
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private verificarPermissao() {
    const usuario = this.authService.obterUsuarioAtual();
    
    if (!usuario || !usuario.roles) {
      this.viewContainer.clear();
      return;
    }

    let temPermissao = false;
    
    if (Array.isArray(this.appHasRole)) {
      temPermissao = this.appHasRole.some(role => usuario.roles.includes(role));
    } else {
      temPermissao = usuario.roles.includes(this.appHasRole);
    }

    if (temPermissao) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}

