import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BuscaProdutos } from './busca-produtos';

describe('BuscaProdutos', () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [BuscaProdutos],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
    vi.useRealTimers();
  });

  it('applies debounceTime and filters the API results with switchMap', async () => {
    const fixture = TestBed.createComponent(BuscaProdutos);
    fixture.detectChanges();
    await fixture.whenStable();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = 'jacket';
    input.dispatchEvent(new Event('input'));

    httpTesting.expectNone('https://fakestoreapi.com/products');

    vi.advanceTimersByTime(500);
    fixture.detectChanges();

    const request = httpTesting.expectOne('https://fakestoreapi.com/products');
    expect(request.request.method).toBe('GET');
    request.flush([
      { id: 1, title: 'Brown Jacket', price: 100 },
      { id: 2, title: 'Blue Shirt', price: 50 },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.resultados().map((item) => item.title)).toEqual([
      'Brown Jacket',
    ]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Brown Jacket');
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('Blue Shirt');
  });
});
