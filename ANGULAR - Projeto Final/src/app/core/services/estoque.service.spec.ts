import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Estoque } from './estoque.service';

describe('Estoque', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('inicia com produtos de exemplo e calcula o resumo', () => {
    const service = TestBed.inject(Estoque);
    expect(service.lista().length).toBe(8);
    expect(service.resumo().totalProdutos).toBe(8);
    expect(service.resumo().valorTotal).toBeGreaterThan(0);
  });

  it('adiciona, atualiza e remove produtos', () => {
    const service = TestBed.inject(Estoque);
    const criado = service.adicionar({
      nome: 'Produto de Teste',
      categoria: 'Casa',
      preco: 99.9,
      quantidade: 3,
      estoqueMinimo: 1,
      descricao: 'Descrição de teste',
    });

    expect(service.buscarPorId(criado.id)?.nome).toBe('Produto de Teste');

    service.atualizar(criado.id, { quantidade: 10 });
    expect(service.buscarPorId(criado.id)?.quantidade).toBe(10);

    service.remover(criado.id);
    expect(service.buscarPorId(criado.id)).toBeUndefined();
  });
});
