import { Injectable, Input } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

export interface User {
  username: string;
  email: string;
  roles: string[];
  dataNascimento?: string;
  cpf?: string;
  endereco?: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.checkAuthStatus());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private usuarioAtualSubject = new BehaviorSubject<User | null>(this.obterUsuarioAtual());
  public usuarioAtual$ = this.usuarioAtualSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(username: string, email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, {
      username,
      email,
      password
    }).pipe(
      tap(response => {
        localStorage.setItem('auth_token', response.token);
        localStorage.setItem('current_user', JSON.stringify(response.user));
        this.isAuthenticatedSubject.next(true);
        this.usuarioAtualSubject.next(response.user);
      }),
      map(() => true),
      catchError(error => {
        console.error('Erro no registro:', error);
        throw error;
      })
    );
  }

  login(username: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
      username,
      password
    }).pipe(
      tap(response => {
        localStorage.setItem('auth_token', response.token);
        localStorage.setItem('current_user', JSON.stringify(response.user));
        this.isAuthenticatedSubject.next(true);
        this.usuarioAtualSubject.next(response.user);
      }),
      map(() => true),
      catchError(error => {
        console.error('Erro no login:', error);
        return of(false);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
    this.isAuthenticatedSubject.next(false);
    this.usuarioAtualSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.checkAuthStatus();
  }

  obterUsuarioAtual(): User | null {
    const usuarioStr = localStorage.getItem('current_user');
    return usuarioStr ? JSON.parse(usuarioStr) : null;
  }

  hasRole(role: string): boolean {
    const usuario = this.obterUsuarioAtual();
    return usuario?.roles?.includes(role) || false;
  }

  hasAnyRole(roles: string[]): boolean {
    const usuario = this.obterUsuarioAtual();
    if (!usuario?.roles) return false;
    return roles.some(role => usuario.roles.includes(role));
  }

  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN');
  }

  private checkAuthStatus(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  atualizarPerfil(dadosUsuario: Partial<User>): Observable<User> {
    const token = localStorage.getItem('auth_token');
    
    if (!token) {
      console.error('Token não encontrado no localStorage');
      throw new Error('Token de autenticação não encontrado');
    }
    
    console.log('Token encontrado:', token.substring(0, 20) + '...');
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    console.log('Enviando requisição PUT para:', `${this.apiUrl}/profile`);
    console.log('Dados:', dadosUsuario);

    return this.http.put<User>(`${this.apiUrl}/profile`, dadosUsuario, { headers }).pipe(
      tap(usuarioAtualizado => {
        // Atualizar o usuário no localStorage
        localStorage.setItem('current_user', JSON.stringify(usuarioAtualizado));
        // Atualizar o observable
        this.usuarioAtualSubject.next(usuarioAtualizado);
      }),
      catchError(error => {
        console.error('Erro ao atualizar perfil:', error);
        throw error;
      })
    );
  }
}
