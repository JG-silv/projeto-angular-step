import { Component, computed, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { debounceTime, filter, map, switchMap, tap } from 'rxjs';
import { Subject } from 'rxjs';
import { Categoria, Produto } from '../../core/models';
import { ProdutoApi } from '../../core/services/produto-api.service';
import { Estoque } from '../../core/services/estoque.service';
import { CardProduto } from '../../shared/components/card-produto/card-produto';

@Component({
  selector: 'app-produtos',
  imports: [CardProduto, ReactiveFormsModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  private readonly estoque = inject(Estoque);
  private readonly api = inject(ProdutoApi);
  private readonly sincronizarClique = new Subject<void>();

  readonly produtos = this.estoque.lista;
  readonly categorias: Categoria[] = [
    'Eletrônicos',
    'Periféricos',
    'Escritório',
    'Áudio',
    'Casa',
  ];

  busca = new FormControl('');
  readonly termo = signal('');
  readonly categoria = signal<Categoria | 'Todas'>('Todas');
  readonly importando = signal(false);
  readonly mensagem = signal('');

  readonly filtrados = computed(() => {
    const termo = this.termo().trim().toLowerCase();
    const categoria = this.categoria();

    return this.produtos().filter(
      (produto) =>
        (categoria === 'Todas' || produto.categoria === categoria) &&
        (termo === '' ||
          produto.nome.toLowerCase().includes(termo) ||
          produto.descricao.toLowerCase().includes(termo)),
    );
  });

  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    categoria: new FormControl<Categoria>('Eletrônicos', [Validators.required]),
    preco: new FormControl(0, [Validators.required, Validators.min(0.01)]),
    quantidade: new FormControl(0, [Validators.required, Validators.min(0)]),
    estoqueMinimo: new FormControl(1, [Validators.required, Validators.min(0)]),
    descricao: new FormControl('', [Validators.required]),
  });

  constructor() {
    this.busca.valueChanges
      .pipe(
        debounceTime(250),
        filter((valor): valor is string => valor !== null),
        map((valor) => valor.trim().toLowerCase()),
      )
      .subscribe((termo) => this.termo.set(termo));

    this.sincronizarClique
      .pipe(
        tap(() => {
          this.importando.set(true);
          this.mensagem.set('');
        }),
        switchMap(() =>
          this.api.listarProdutos().pipe(
            map((itens) =>
              itens.slice(0, 3).map((item) => ({
                nome: item.title,
                categoria: 'Eletrônicos' as Categoria,
                preco: item.price,
                quantidade: 10,
                estoqueMinimo: 2,
                descricao: item.description,
              })),
            ),
          ),
        ),
      )
      .subscribe({
        next: (itens) => {
          for (const item of itens) {
            const existe = this.produtos().some((p) => p.nome === item.nome);
            if (!existe) this.estoque.adicionar(item);
          }
          this.importando.set(false);
          this.mensagem.set('Produtos da Fake Store API sincronizados.');
        },
        error: () => {
          this.importando.set(false);
          this.mensagem.set('Não foi possível consultar a API.');
        },
      });
  }

  adicionar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const dados = this.formulario.getRawValue();
    this.estoque.adicionar({
      nome: dados.nome ?? '',
      categoria: dados.categoria ?? 'Eletrônicos',
      preco: dados.preco ?? 0,
      quantidade: dados.quantidade ?? 0,
      estoqueMinimo: dados.estoqueMinimo ?? 0,
      descricao: dados.descricao ?? '',
    });

    this.formulario.reset({
      nome: '',
      categoria: 'Eletrônicos',
      preco: 0,
      quantidade: 0,
      estoqueMinimo: 1,
      descricao: '',
    });
    this.mensagem.set('Produto cadastrado com sucesso.');
  }

  remover(id: number): void {
    this.estoque.remover(id);
    this.mensagem.set('Produto removido.');
  }

  sincronizarApi(): void {
    this.sincronizarClique.next();
  }

  alterarCategoria(event: Event): void {
    this.categoria.set((event.target as HTMLSelectElement).value as Categoria | 'Todas');
  }

  get nome() {
    return this.formulario.controls.nome;
  }
}
