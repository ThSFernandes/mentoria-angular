import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnInit, OnDestroy {
  isAuthenticated = false;
  usuarioAtual: { username: string; email: string } | null = null;
  private inscricaoAuth?: Subscription;
  private inscricaoUsuario?: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.inscricaoAuth = this.authService.isAuthenticated$.subscribe(
      estaAutenticado => this.isAuthenticated = estaAutenticado
    );
    
    this.inscricaoUsuario = this.authService.usuarioAtual$.subscribe(
      usuario => this.usuarioAtual = usuario
    );
  }

  ngOnDestroy(): void {
    this.inscricaoAuth?.unsubscribe();
    this.inscricaoUsuario?.unsubscribe();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
