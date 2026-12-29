import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { debounceTime, map, switchMap, tap } from 'rxjs';
export interface ProdutoApi {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-busca-produtos',
  imports: [CurrencyPipe, ReactiveFormsModule, RouterLink],
  templateUrl: './busca-produtos.html',
  styleUrl: './busca-produtos.css',
})
export class BuscaProdutos {
  private readonly http = inject(HttpClient);

  campoBusca = new FormControl('');
  resultados = signal<ProdutoApi[]>([]);
  carregando = signal(false);
  termoBuscado = signal('');

  constructor() {
    this.campoBusca.valueChanges
      .pipe(
        debounceTime(500),
        tap((valor) => {
          console.log('Buscando:', valor);
          this.termoBuscado.set(valor ?? '');
          this.carregando.set(true);
        }),
        switchMap((valor) =>
          this.http.get<ProdutoApi[]>('https://fakestoreapi.com/products').pipe(
            map((produtos) =>
              produtos.filter((produto) =>
                produto.title.toLowerCase().includes((valor ?? '').toLowerCase().trim()),
              ),
            ),
          ),
        ),
      )
      .subscribe((produtos) => {
        this.resultados.set(produtos);
        this.carregando.set(false);
      });
  }
}
