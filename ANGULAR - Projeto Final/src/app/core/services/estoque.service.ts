import { Injectable, computed, inject, signal } from '@angular/core';
import { Categoria, Produto, ResumoEstoque, statusEstoque } from '../models';

const CHAVE_ESTOQUE = 'projeto-final:estoque';

const PRODUTOS_INICIAIS: Produto[] = [
  {
    id: 1,
    nome: 'Notebook Gamer 15"',
    categoria: 'Eletrônicos',
    preco: 4599.9,
    quantidade: 12,
    estoqueMinimo: 4,
    descricao: 'Notebook com processador dedicado, 16 GB de RAM e SSD de 512 GB.',
  },
  {
    id: 2,
    nome: 'Teclado Mecânico RGB',
    categoria: 'Periféricos',
    preco: 349.9,
    quantidade: 3,
    estoqueMinimo: 5,
    descricao: 'Teclado mecânico com switches táteis e iluminação RGB.',
  },
  {
    id: 3,
    nome: 'Mouse Sem Fio',
    categoria: 'Periféricos',
    preco: 129.9,
    quantidade: 28,
    estoqueMinimo: 8,
    descricao: 'Mouse ergonômico com conexão Bluetooth e bateria de longa duração.',
  },
  {
    id: 4,
    nome: 'Monitor 27" Full HD',
    categoria: 'Eletrônicos',
    preco: 1599.0,
    quantidade: 0,
    estoqueMinimo: 3,
    descricao: 'Monitor IPS de 27 polegadas com taxa de atualização de 75 Hz.',
  },
  {
    id: 5,
    nome: 'Cadeira Ergonômica',
    categoria: 'Escritório',
    preco: 1199.0,
    quantidade: 7,
    estoqueMinimo: 2,
    descricao: 'Cadeira com ajuste de altura, apoio lombar e braços reguláveis.',
  },
  {
    id: 6,
    nome: 'Headset Bluetooth',
    categoria: 'Áudio',
    preco: 429.9,
    quantidade: 15,
    estoqueMinimo: 5,
    descricao: 'Headset sem fio com cancelamento de ruído e microfone removível.',
  },
  {
    id: 7,
    nome: 'Webcam Full HD',
    categoria: 'Eletrônicos',
    preco: 279.9,
    quantidade: 4,
    estoqueMinimo: 4,
    descricao: 'Câmera 1080p com microfone embutido e campo de visão amplo.',
  },
  {
    id: 8,
    nome: 'Mesa Ajustável',
    categoria: 'Escritório',
    preco: 1899.0,
    quantidade: 5,
    estoqueMinimo: 2,
    descricao: 'Mesa com ajuste de altura elétrico e memória de posições.',
  },
];

@Injectable({ providedIn: 'root' })
export class Estoque {
  private readonly produtos = signal<Produto[]>(this.carregar());

  readonly lista = this.produtos.asReadonly();
  readonly resumo = computed<ResumoEstoque>(() => {
    const itens = this.produtos();
    const categorias = new Map<Categoria, number>();

    for (const produto of itens) {
      categorias.set(produto.categoria, (categorias.get(produto.categoria) ?? 0) + 1);
    }

    return {
      totalProdutos: itens.length,
      itensEmEstoque: itens.reduce((total, p) => total + p.quantidade, 0),
      valorTotal: itens.reduce((total, p) => total + p.quantidade * p.preco, 0),
      itensCriticos: itens.filter((p) => statusEstoque(p) !== 'ok').length,
      categorias: Array.from(categorias, ([nome, quantidade]) => ({ nome, quantidade })),
    };
  });

  buscarPorId(id: number): Produto | undefined {
    return this.produtos().find((produto) => produto.id === id);
  }

  adicionar(dados: Omit<Produto, 'id'>): Produto {
    const proximoId = Math.max(0, ...this.produtos().map((p) => p.id)) + 1;
    const produto: Produto = { ...dados, id: proximoId };
    this.produtos.update((itens) => [produto, ...itens]);
    this.salvar();
    return produto;
  }

  atualizar(id: number, dados: Partial<Produto>): void {
    this.produtos.update((itens) =>
      itens.map((produto) => (produto.id === id ? { ...produto, ...dados, id } : produto)),
    );
    this.salvar();
  }

  remover(id: number): void {
    this.produtos.update((itens) => itens.filter((produto) => produto.id !== id));
    this.salvar();
  }

  restaurarExemplo(): void {
    this.produtos.set(PRODUTOS_INICIAIS.map((p) => ({ ...p })));
    this.salvar();
  }

  private carregar(): Produto[] {
    try {
      const salvo = localStorage.getItem(CHAVE_ESTOQUE);
      if (salvo) {
        const dados = JSON.parse(salvo) as Produto[];
        if (Array.isArray(dados)) return dados;
      }
    } catch {
      console.warn('Não foi possível ler o estoque salvo; usando dados iniciais.');
    }
    return PRODUTOS_INICIAIS.map((p) => ({ ...p }));
  }

  private salvar(): void {
    localStorage.setItem(CHAVE_ESTOQUE, JSON.stringify(this.produtos()));
  }
}
