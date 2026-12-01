import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Usuario } from './usuario';

describe('Usuario', () => {
  let service: Usuario;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Usuario);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('requests the users from Fake Store API', () => {
    service.listarUsuarios().subscribe((users) => {
      expect(users).toEqual([
        {
          id: 1,
          name: { firstname: 'Alice', lastname: 'Smith' },
          username: 'alice',
          email: 'alice@example.com',
        },
      ]);
    });

    const request = httpTesting.expectOne('https://fakestoreapi.com/users');
    expect(request.request.method).toBe('GET');
    request.flush([
      {
        id: 1,
        name: { firstname: 'Alice', lastname: 'Smith' },
        username: 'alice',
        email: 'alice@example.com',
      },
    ]);
  });
});
