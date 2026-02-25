import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ComunicacaoService, Mensagem } from '../../../service/comunicacao.service';

@Component({
  selector: 'app-mensagem-receptor',
  standalone: false,
  templateUrl: './mensagem-receptor.component.html',
  styleUrl: './mensagem-receptor.component.scss'
})
export class MensagemReceptorComponent implements OnInit, OnDestroy {
  mensagens: Mensagem[] = [];
  private subscription?: Subscription;

  constructor(private comunicacaoService: ComunicacaoService) { }

  ngOnInit(): void {
    this.subscription = this.comunicacaoService.mensagens$.subscribe(
      (mensagens) => {
        this.mensagens = mensagens;
      }
    );
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  removerMensagem(id: number): void {
    this.comunicacaoService.removerMensagem(id);
  }

  limparTodas(): void {
    this.comunicacaoService.limparMensagens();
  }

  getCorTipo(tipo: Mensagem['tipo']): string {
    const cores: Record<Mensagem['tipo'], string> = {
      info: '#2196f3',
      sucesso: '#4caf50',
      erro: '#f44336',
      aviso: '#ff9800'
    };
    return cores[tipo] || '#666';
  }

  getIconeTipo(tipo: Mensagem['tipo']): string {
    const icones: Record<Mensagem['tipo'], string> = {
      info: 'ℹ️',
      sucesso: '✓',
      erro: '✗',
      aviso: '⚠'
    };
    return icones[tipo] || '•';
  }
}
