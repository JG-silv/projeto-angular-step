export type Categoria = 'Eletrônicos' | 'Periféricos' | 'Escritório' | 'Áudio' | 'Casa';

export interface Produto {
  id: number;
  nome: string;
  categoria: Categoria;
  preco: number;
  quantidade: number;
  estoqueMinimo: number;
  descricao: string;
  imagem?: string;
}

export interface ProdutoApiItem {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface UsuarioApi {
  id: number;
  name: {
    firstname: string;
    lastname: string;
  };
  username: string;
  email: string;
  phone: string;
}

export interface ResumoEstoque {
  totalProdutos: number;
  itensEmEstoque: number;
  valorTotal: number;
  itensCriticos: number;
  categorias: { nome: string; quantidade: number }[];
}

export function statusEstoque(produto: Produto): 'ok' | 'warn' | 'error' {
  if (produto.quantidade === 0) return 'error';
  if (produto.quantidade <= produto.estoqueMinimo) return 'warn';
  return 'ok';
}
