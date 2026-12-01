import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UsuarioApi {
  id: number;
  name: {
    firstname: string;
    lastname: string;
  };
  username: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class Usuario {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://fakestoreapi.com/users';

  listarUsuarios(): Observable<UsuarioApi[]> {
    return this.http.get<UsuarioApi[]>(this.apiUrl);
  }
}
