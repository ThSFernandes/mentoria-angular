import { Component } from '@angular/core';
import { ComunicacaoService } from '../../../service/comunicacao.service';

@Component({
  selector: 'app-mensagem-emissor',
  standalone: false,
  templateUrl: './mensagem-emissor.component.html',
  styleUrl: './mensagem-emissor.component.scss'
})
export class MensagemEmissorComponent {
  novaMensagem: string = '';
  tipoMensagem: 'info' | 'sucesso' | 'erro' | 'aviso' = 'info';

  constructor(private comunicacaoService: ComunicacaoService) { }

  enviarMensagem(): void {
    if (this.novaMensagem.trim()) {
      this.comunicacaoService.enviarMensagem(
        this.novaMensagem.trim(),
        this.tipoMensagem
      );
      this.novaMensagem = '';
    }
  }

  enviarMensagemRapida(tipo: 'info' | 'sucesso' | 'erro' | 'aviso'): void {
    const mensagens: Record<string, string> = {
      info: 'Esta é uma mensagem informativa!',
      sucesso: 'Operação realizada com sucesso!',
      erro: 'Ocorreu um erro na operação!',
      aviso: 'Atenção: Esta é uma mensagem de aviso!'
    };

    this.comunicacaoService.enviarMensagem(mensagens[tipo], tipo);
  }
}
