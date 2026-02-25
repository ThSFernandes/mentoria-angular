import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Post } from '../app/models/post';

export interface NotificacaoPost {
  id: number;
  post: Post;
  timestamp: Date;
  lida: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacaoPostService {
  private notificacoesSubject = new BehaviorSubject<NotificacaoPost[]>([]);
  public notificacoes$: Observable<NotificacaoPost[]> = this.notificacoesSubject.asObservable();

  private contadorId = 0;

  constructor() { }

  notificarNovoPost(post: Post): void {
    const novaNotificacao: NotificacaoPost = {
      id: this.contadorId++,
      post,
      timestamp: new Date(),
      lida: false
    };

    const notificacoesAtuais = this.notificacoesSubject.value;
    this.notificacoesSubject.next([novaNotificacao, ...notificacoesAtuais]);
  }

  marcarComoLida(id: number): void {
    const notificacoesAtuais = this.notificacoesSubject.value;
    const notificacoesAtualizadas = notificacoesAtuais.map(n => 
      n.id === id ? { ...n, lida: true } : n
    );
    this.notificacoesSubject.next(notificacoesAtualizadas);
  }

  removerNotificacao(id: number): void {
    const notificacoesAtuais = this.notificacoesSubject.value;
    const notificacoesFiltradas = notificacoesAtuais.filter(n => n.id !== id);
    this.notificacoesSubject.next(notificacoesFiltradas);
  }

  limparTodas(): void {
    this.notificacoesSubject.next([]);
  }

  getNotificacoesNaoLidas(): number {
    return this.notificacoesSubject.value.filter(n => !n.lida).length;
  }

  getNotificacoes(): NotificacaoPost[] {
    return this.notificacoesSubject.value;
  }
}
