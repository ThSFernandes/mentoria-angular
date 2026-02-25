import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../service/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit, OnDestroy {
  usuarioAtual: User | null = null;
  estaEditando = false;
  formularioPerfil!: FormGroup;
  estaCarregando = false;
  mensagemErro = '';
  mensagemSucesso = '';
  private inscricaoUsuario?: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    this.inscricaoUsuario = this.authService.usuarioAtual$.subscribe(
      usuario => {
        this.usuarioAtual = usuario;
        this.inicializarFormulario();
      }
    );
    if (!this.usuarioAtual) {
      this.usuarioAtual = this.authService.obterUsuarioAtual();
      this.inicializarFormulario();
    }
  }

  ngOnDestroy(): void {
    this.inscricaoUsuario?.unsubscribe();
  }

  inicializarFormulario(): void {
    if (!this.usuarioAtual) return;


    let dataNascimentoFormatada = '';
    if (this.usuarioAtual.dataNascimento) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(this.usuarioAtual.dataNascimento)) {
        const partes = this.usuarioAtual.dataNascimento.split('-');
        dataNascimentoFormatada = `${partes[2]}/${partes[1]}/${partes[0]}`;
      } else {
        dataNascimentoFormatada = this.usuarioAtual.dataNascimento;
      }
    }

    let cpfFormatado = '';
    if (this.usuarioAtual.cpf) {
      const cleaned = this.usuarioAtual.cpf.replace(/\D/g, '');
      if (cleaned.length === 11) {
        cpfFormatado = cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
      } else {
        cpfFormatado = this.usuarioAtual.cpf;
      }
    }

    this.formularioPerfil = this.fb.group({
      username: [{ value: this.usuarioAtual.username, disabled: true }],
      email: [{ value: this.usuarioAtual.email, disabled: true }],
      dataNascimento: [dataNascimentoFormatada, [Validators.required]],
      cpf: [cpfFormatado, [Validators.required, this.validadorCpf]],
      endereco: [this.usuarioAtual.endereco || '', [Validators.required]]
    });
  }

  validadorCpf(control: any) {
    if (!control.value) {
      return null;
    }
    const cpf = control.value.replace(/\D/g, '');
    if (cpf.length !== 11) {
      return { cpfInvalido: true };
    }
    if (/^(\d)\1{10}$/.test(cpf)) {
      return { cpfInvalido: true };
    }
    return null;
  }

  alternarEdicao(): void {
    this.estaEditando = !this.estaEditando;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    if (this.estaEditando) {
      this.formularioPerfil.enable();
      this.formularioPerfil.get('username')?.disable();
      this.formularioPerfil.get('email')?.disable();
    } else {
      this.formularioPerfil.disable();
      this.inicializarFormulario();
    }
  }

  aoEnviar(): void {
    if (this.formularioPerfil.invalid) {
      this.formularioPerfil.markAllAsTouched();
      this.mensagemErro = 'Por favor, preencha todos os campos corretamente.';
      return;
    }

    this.estaCarregando = true;
    this.mensagemErro = '';
    this.mensagemSucesso = '';

    const valorFormulario = this.formularioPerfil.value;

    let dataNascimentoFormatada = valorFormulario.dataNascimento;
    if (dataNascimentoFormatada) {
      dataNascimentoFormatada = dataNascimentoFormatada.trim();

      if (dataNascimentoFormatada.includes('/')) {
        const partes = dataNascimentoFormatada.split('/');
        if (partes.length === 3) {
          const dia = partes[0].padStart(2, '0');
          const mes = partes[1].padStart(2, '0');
          const ano = partes[2];
          dataNascimentoFormatada = `${ano}-${mes}-${dia}`;
        }
      }
      else if (dataNascimentoFormatada.includes('-') && dataNascimentoFormatada.length === 10) {
      }
      else if (dataNascimentoFormatada.length === 8 && !isNaN(Number(dataNascimentoFormatada))) {
        const dia = dataNascimentoFormatada.substring(0, 2);
        const mes = dataNascimentoFormatada.substring(2, 4);
        const ano = dataNascimentoFormatada.substring(4, 8);
        dataNascimentoFormatada = `${ano}-${mes}-${dia}`;
      }
    }

    const cpfLimpo = valorFormulario.cpf ? valorFormulario.cpf.replace(/\D/g, '') : '';

    const dadosAtualizacao: Partial<User> = {
      dataNascimento: dataNascimentoFormatada,
      cpf: cpfLimpo,
      endereco: valorFormulario.endereco
    };

    console.log('Dados a serem enviados:', dadosAtualizacao);

    this.authService.atualizarPerfil(dadosAtualizacao).subscribe({
      next: (usuarioAtualizado) => {
        this.estaCarregando = false;
        this.usuarioAtual = usuarioAtualizado;
        this.mensagemSucesso = 'Perfil atualizado com sucesso!';
        this.estaEditando = false;
        this.formularioPerfil.disable();
        this.formularioPerfil.get('username')?.disable();
        this.formularioPerfil.get('email')?.disable();

        setTimeout(() => {
          this.mensagemSucesso = '';
        }, 3000);
      },
      error: (erro) => {
        this.estaCarregando = false;
        console.error('Erro ao atualizar perfil:', erro);

        let mensagemErro = 'Erro ao atualizar perfil. Tente novamente.';

        if (erro.error) {
          if (typeof erro.error === 'string') {
            mensagemErro = erro.error;
          }
          else if (erro.error.message) {
            mensagemErro = erro.error.message;
          }
          else if (Array.isArray(erro.error)) {
            mensagemErro = erro.error.map((e: any) => e.defaultMessage || e.message).join(', ');
          }
        } else if (erro.message) {
          mensagemErro = erro.message;
        }

        this.mensagemErro = mensagemErro;
      }
    });
  }

  obterExibicaoPermissoes(): string {
    if (!this.usuarioAtual?.roles || this.usuarioAtual.roles.length === 0) {
      return 'Nenhum';
    }
    return this.usuarioAtual.roles.join(', ');
  }

  obterErroCampo(nomeCampo: string): string {
    const campo = this.formularioPerfil.get(nomeCampo);
    if (campo?.hasError('required') && campo.touched) {
      return 'Este campo é obrigatório';
    }
    if (campo?.hasError('cpfInvalido') && campo.touched) {
      return 'CPF inválido';
    }
    return '';
  }
}
