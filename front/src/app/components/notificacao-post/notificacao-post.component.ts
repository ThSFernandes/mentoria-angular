import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { NotificacaoPostService, NotificacaoPost } from '../../../service/notificacao-post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notificacao-post',
  standalone: false,
  templateUrl: './notificacao-post.component.html',
  styleUrl: './notificacao-post.component.scss'
})
export class NotificacaoPostComponent implements OnInit, OnDestroy {
  notificacoes: NotificacaoPost[] = [];
  mostrarNotificacoes = false;
  private subscription?: Subscription;

  constructor(
    private notificacaoService: NotificacaoPostService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.subscription = this.notificacaoService.notificacoes$.subscribe(
      (notificacoes) => {
        this.notificacoes = notificacoes;
      }
    );
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  toggleNotificacoes(): void {
    this.mostrarNotificacoes = !this.mostrarNotificacoes;
  }

  abrirPost(notificacao: NotificacaoPost): void {
    this.notificacaoService.marcarComoLida(notificacao.id);
    this.router.navigate(['/post', notificacao.post.id]);
    this.mostrarNotificacoes = false;
  }

  removerNotificacao(id: number, event: Event): void {
    event.stopPropagation();
    this.notificacaoService.removerNotificacao(id);
  }

  limparTodas(): void {
    this.notificacaoService.limparTodas();
  }

  getNotificacoesNaoLidas(): number {
    return this.notificacoes.filter(n => !n.lida).length;
  }
}
