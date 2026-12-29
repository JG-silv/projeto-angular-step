import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  usuario = '';
  senha = '';
  erro = '';

  entrar(formulario: NgForm): void {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }

    if (!this.auth.entrar(this.usuario, this.senha)) {
      this.erro = 'Informe usuário e senha.';
      return;
    }

    void this.router.navigateByUrl(this.returnUrl());
  }

  simular(admin: boolean): void {
    this.auth.simularLogin(admin);
    void this.router.navigateByUrl(this.returnUrl());
  }

  private returnUrl(): string {
    const destino = this.route.snapshot.queryParamMap.get('returnUrl');
    return destino?.startsWith('/') && !destino.startsWith('//') ? destino : '/painel-adm';
  }
}
