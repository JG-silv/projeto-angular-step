import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BuscaLocal } from './busca-local';

describe('BuscaLocal', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [BuscaLocal],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts with all local products and filters them after debounceTime', async () => {
    const fixture = TestBed.createComponent(BuscaLocal);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.resultados().length).toBe(8);

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = 'teclado';
    input.dispatchEvent(new Event('input'));

    expect(fixture.componentInstance.resultados().length).toBe(8);

    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    expect(fixture.componentInstance.resultados().map((item) => item.nome)).toEqual([
      'Teclado Mecânico',
    ]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Teclado Mecânico');
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('Mouse Sem Fio');
  });

  it('filters by category and shows an empty state when nothing matches', async () => {
    const fixture = TestBed.createComponent(BuscaLocal);
    fixture.detectChanges();
    await fixture.whenStable();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = 'escritório';
    input.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    expect(fixture.componentInstance.resultados().length).toBe(2);

    input.value = 'inexistente';
    input.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    expect(fixture.componentInstance.resultados()).toEqual([]);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Nenhum produto local encontrado.',
    );
  });
});
