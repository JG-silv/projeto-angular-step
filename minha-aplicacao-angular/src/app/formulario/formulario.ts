import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  username = '';
  password = '';
  carregando = false;
  erro = '';

  entrar(formulario: NgForm): void {
    if (formulario.invalid || this.carregando) {
      formulario.control.markAllAsTouched();
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.auth.login(this.username, this.password).subscribe({
      next: () => {
        this.carregando = false;
        formulario.resetForm();
        void this.router.navigateByUrl(this.getReturnUrl());
      },
      error: (error: unknown) => {
        console.error('Falha ao autenticar na DummyJSON:', error);
        this.carregando = false;
        this.erro = 'Login inválido. Confira o username e a password.';
      },
    });
  }

  simularLoginAdmin(): void {
    localStorage.setItem('token', '123456');
    localStorage.setItem('isAdmin', 'true');
    void this.router.navigateByUrl(this.getReturnUrl());
  }

  simularLogout(): void {
    this.auth.logout();
    localStorage.removeItem('isAdmin');
  }

  private getReturnUrl(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

    return returnUrl?.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : '/painel-adm';
  }
}
