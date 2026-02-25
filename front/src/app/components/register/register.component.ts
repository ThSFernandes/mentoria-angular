import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  errorMessage = '';
  successMessage = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Se já estiver autenticado, redirecionar para home
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/home']);
    }
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const { username, email, password } = this.registerForm.value;

    this.authService.register(username, email, password).subscribe({
      next: (success: boolean) => {
        this.isLoading = false;
        if (success) {
          this.successMessage = 'Registro realizado com sucesso! Redirecionando...';
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1500);
        } else {
          this.errorMessage = 'Erro ao realizar registro. Tente novamente.';
        }
      },
      error: (error) => {
        this.isLoading = false;
        if (error.error) {
          this.errorMessage = typeof error.error === 'string' ? error.error : 'Erro ao realizar registro. Tente novamente.';
        } else {
          this.errorMessage = 'Erro ao realizar registro. Tente novamente.';
        }
      }
    });
  }

  get usernameControl() {
    return this.registerForm.get('username');
  }

  get emailControl() {
    return this.registerForm.get('email');
  }

  get passwordControl() {
    return this.registerForm.get('password');
  }

  get confirmPasswordControl() {
    return this.registerForm.get('confirmPassword');
  }

  get usernameInvalid() {
    const control = this.usernameControl;
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  get emailInvalid() {
    const control = this.emailControl;
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  get passwordInvalid() {
    const control = this.passwordControl;
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  get confirmPasswordInvalid() {
    const control = this.confirmPasswordControl;
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }
}

