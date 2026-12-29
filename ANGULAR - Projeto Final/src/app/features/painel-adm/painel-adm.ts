import { Component, inject, signal } from '@angular/core';
import { ProdutoApi } from '../../core/services/produto-api.service';
import { Estoque } from '../../core/services/estoque.service';
import { UsuarioApi } from '../../core/models';

@Component({
  selector: 'app-painel-adm',
  imports: [],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css',
})
export class PainelAdm {
  private readonly api = inject(ProdutoApi);
  private readonly estoque = inject(Estoque);

  readonly usuarios = signal<UsuarioApi[]>([]);
  readonly carregando = signal(true);
  readonly erro = signal(false);
  readonly mensagem = signal('');

  constructor() {
    this.carregarUsuarios();
  }

  carregarUsuarios(): void {
    this.carregando.set(true);
    this.erro.set(false);

    this.api.listarUsuarios().subscribe({
      next: (dados) => {
        this.usuarios.set(dados);
        this.carregando.set(false);
      },
      error: () => {
        this.carregando.set(false);
        this.erro.set(true);
      },
    });
  }

  restaurarDados(): void {
    this.estoque.restaurarExemplo();
    this.mensagem.set('Estoque restaurado para os dados iniciais.');
  }
}
