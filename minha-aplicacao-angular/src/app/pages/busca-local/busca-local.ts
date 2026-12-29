import { CurrencyPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, filter, map } from 'rxjs';

export interface ProdutoLocal {
  id: number;
  nome: string;
  categoria: string;
  preco: number;
}

@Component({
  selector: 'app-busca-local',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './busca-local.html',
  styleUrl: './busca-local.css',
})
export class BuscaLocal {
  readonly produtos: ProdutoLocal[] = [
    { id: 1, nome: 'Notebook Gamer', categoria: 'Eletrônicos', preco: 4599.9 },
    { id: 2, nome: 'Teclado Mecânico', categoria: 'Periféricos', preco: 349.9 },
    { id: 3, nome: 'Mouse Sem Fio', categoria: 'Periféricos', preco: 129.9 },
    { id: 4, nome: 'Monitor 27 polegadas', categoria: 'Eletrônicos', preco: 1599.0 },
    { id: 5, nome: 'Cadeira Ergonômica', categoria: 'Escritório', preco: 1199.0 },
    { id: 6, nome: 'Headset Bluetooth', categoria: 'Áudio', preco: 429.9 },
    { id: 7, nome: 'Webcam Full HD', categoria: 'Eletrônicos', preco: 279.9 },
    { id: 8, nome: 'Mesa Ajustável', categoria: 'Escritório', preco: 1899.0 },
  ];

  campoBusca = new FormControl('');
  resultados = signal<ProdutoLocal[]>(this.produtos);
  termoBuscado = signal('');

  constructor() {
    this.campoBusca.valueChanges
      .pipe(
        debounceTime(300),
        filter((valor): valor is string => valor !== null),
        map((valor) => {
          const termo = valor.trim().toLowerCase();
          this.termoBuscado.set(termo);
          return this.produtos.filter(
            (produto) =>
              produto.nome.toLowerCase().includes(termo) ||
              produto.categoria.toLowerCase().includes(termo),
          );
        }),
      )
      .subscribe((produtos) => this.resultados.set(produtos));
  }
}
