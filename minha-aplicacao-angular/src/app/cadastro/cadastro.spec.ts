import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Cadastro } from './cadastro';

describe('Cadastro', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cadastro],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('shows validation errors and does not submit an invalid form', async () => {
    const fixture = TestBed.createComponent(Cadastro);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    (element.querySelector('form') as HTMLFormElement).dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(element.textContent).toContain(
      'O nome é obrigatório e deve ter pelo menos 3 caracteres.',
    );
    expect(element.textContent).toContain('Informe um email válido.');
    expect(element.textContent).toContain('A senha deve ter pelo menos 6 caracteres.');
    expect(element.textContent).not.toContain('Cadastro realizado com sucesso!');
  });
});
