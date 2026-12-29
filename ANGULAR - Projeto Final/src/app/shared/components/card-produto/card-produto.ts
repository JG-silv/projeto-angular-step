import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produto, statusEstoque } from '../../../core/models';

@Component({
  selector: 'app-card-produto',
  imports: [CurrencyPipe, NgClass, RouterLink],
  templateUrl: './card-produto.html',
  styleUrl: './card-produto.css',
})
export class CardProduto {
  @Input({ required: true }) produto!: Produto;
  @Output() remover = new EventEmitter<number>();

  get status(): 'ok' | 'warn' | 'error' {
    return statusEstoque(this.produto);
  }

  get rotuloStatus(): string {
    if (this.status === 'error') return 'Sem estoque';
    if (this.status === 'warn') return 'Estoque baixo';
    return 'Disponível';
  }

  excluir(): void {
    this.remover.emit(this.produto.id);
  }
}
