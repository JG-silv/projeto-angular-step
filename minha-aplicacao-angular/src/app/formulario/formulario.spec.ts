import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Formulario } from './formulario';

@Component({
  standalone: true,
  template: '',
})
class TestPage {}

describe('Formulario', () => {
  let httpTesting: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Formulario],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'painel-adm', component: TestPage }]),
      ],
    }).compileComponents();
    httpTesting = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpTesting.verify();
    localStorage.clear();
  });

  it('submits the template-driven login and stores the returned token', async () => {
    const fixture = TestBed.createComponent(Formulario);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const username = element.querySelector('#username') as HTMLInputElement;
    const password = element.querySelector('#password') as HTMLInputElement;
    username.value = 'emilys';
    username.dispatchEvent(new Event('input'));
    password.value = 'emilyspass';
    password.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();

    (element.querySelector('form') as HTMLFormElement).dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    const request = httpTesting.expectOne('https://dummyjson.com/auth/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: 'emilys',
      password: 'emilyspass',
    });
    request.flush({
      id: 1,
      username: 'emilys',
      email: 'emily@example.com',
      firstName: 'Emily',
      lastName: 'Johnson',
      image: 'https://dummyjson.com/icon/emilys/128',
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
    });
    await fixture.whenStable();

    expect(localStorage.getItem('token')).toBe('test-access-token');
    expect(router.url).toBe('/painel-adm');
  });

  it('does not send an empty form and displays field errors', async () => {
    const fixture = TestBed.createComponent(Formulario);
    fixture.detectChanges();
    await fixture.whenStable();

    (fixture.nativeElement.querySelector('form') as HTMLFormElement).dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Informe seu username.');
    expect(fixture.nativeElement.textContent).toContain('Informe sua password.');
    httpTesting.expectNone('https://dummyjson.com/auth/login');
  });
});
