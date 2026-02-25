import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Mensagem {
  id: number;
  texto: string;
  timestamp: Date;
  tipo: 'info' | 'sucesso' | 'erro' | 'aviso';
}

@Injectable({
  providedIn: 'root'
})
//Tipos difenretes de Subject: BehaviorSubject, ReplaySubject, AsyncSubject
export class ComunicacaoService {
  private mensagensSubject = new BehaviorSubject<Mensagem[]>([]);
  public mensagens$: Observable<Mensagem[]> = this.mensagensSubject.asObservable();

  private contadorId = 0;

  constructor() { }

  enviarMensagem(texto: string, tipo: Mensagem['tipo'] = 'info'): void {
    const novaMensagem: Mensagem = {
      id: this.contadorId++,
      texto,
      timestamp: new Date(),
      tipo
    };

    const mensagensAtuais = this.mensagensSubject.value;
    this.mensagensSubject.next([...mensagensAtuais, novaMensagem]);
  }

  limparMensagens(): void {
    this.mensagensSubject.next([]);
  }

  removerMensagem(id: number): void {
    const mensagensAtuais = this.mensagensSubject.value;
    const mensagensFiltradas = mensagensAtuais.filter(m => m.id !== id);
    this.mensagensSubject.next(mensagensFiltradas);
  }

  getMensagens(): Mensagem[] {
    return this.mensagensSubject.value;
  }
}
