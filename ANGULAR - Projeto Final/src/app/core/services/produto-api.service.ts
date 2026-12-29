import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ProdutoApiItem, UsuarioApi } from '../models';

@Injectable({ providedIn: 'root' })
export class ProdutoApi {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://fakestoreapi.com';

  listarProdutos(): Observable<ProdutoApiItem[]> {
    return this.http.get<ProdutoApiItem[]>(`${this.baseUrl}/products`);
  }

  buscarProduto(id: number): Observable<ProdutoApiItem> {
    return this.http.get<ProdutoApiItem>(`${this.baseUrl}/products/${id}`);
  }

  listarUsuarios(): Observable<UsuarioApi[]> {
    return this.http.get<UsuarioApi[]>(`${this.baseUrl}/users`);
  }
}
