import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  username = 'emilys';
  password = 'emilyspass';
  isLoading = false;
  errorMessage = '';

  login(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: (user) => {
        this.isLoading = false;
        const destination =
          user.role === 'admin'
            ? '/painel-adm'
            : user.role === 'user'
              ? '/area-usuario'
              : '/produtos';
        void this.router.navigateByUrl(destination);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage =
          'Não foi possível fazer login. Confira as credenciais e tente novamente.';
      },
    });
  }
}
