import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Estoque } from '../../core/services/estoque.service';
import { statusEstoque } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe, NgClass, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly estoque = inject(Estoque);

  readonly resumo = this.estoque.resumo;
  readonly produtos = this.estoque.lista;

  get criticos() {
    return this.produtos().filter((produto) => statusEstoque(produto) !== 'ok');
  }

  get maiorCategoria(): number {
    return Math.max(1, ...this.resumo().categorias.map((c) => c.quantidade));
  }
}
