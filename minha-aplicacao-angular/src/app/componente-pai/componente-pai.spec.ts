import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentePai } from './componente-pai';

describe('ComponentePai', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentePai],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('sends input to the child and receives its output event', async () => {
    const fixture = TestBed.createComponent(ComponentePai);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Fabio');

    const changeNameButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Alterar nome'),
    );
    changeNameButton?.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Novo nome enviado pelo pai');

    const childButton = element.querySelector('app-componente-filho button') as HTMLButtonElement;
    childButton.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Mensagem enviada do filho para o pai');
  });
});
