import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Auth {
  readonly logado = signal(Boolean(localStorage.getItem('token')));
  readonly admin = signal(localStorage.getItem('isAdmin') === 'true');

  entrar(usuario: string, senha: string): boolean {
    if (!usuario.trim() || !senha.trim()) return false;

    const isAdmin = usuario.trim().toLowerCase() === 'admin';
    localStorage.setItem('token', `sessao-${Date.now()}`);
    localStorage.setItem('isAdmin', String(isAdmin));
    this.logado.set(true);
    this.admin.set(isAdmin);
    return true;
  }

  simularLogin(admin: boolean): void {
    localStorage.setItem('token', '123456');
    localStorage.setItem('isAdmin', String(admin));
    this.logado.set(true);
    this.admin.set(admin);
  }

  sair(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    this.logado.set(false);
    this.admin.set(false);
  }
}
