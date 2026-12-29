import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Estoque } from '../../core/services/estoque.service';
import { statusEstoque } from '../../core/models';

@Component({
  selector: 'app-produto-detalhe',
  imports: [CurrencyPipe, NgClass, ReactiveFormsModule, RouterLink],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css',
})
export class ProdutoDetalhe {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly estoque = inject(Estoque);

  readonly id = Number(this.route.snapshot.paramMap.get('id'));
  readonly produto = computed(() => this.estoque.buscarPorId(this.id));
  readonly mensagem = signal('');

  formulario = new FormGroup({
    preco: new FormControl(0, [Validators.required, Validators.min(0.01)]),
    quantidade: new FormControl(0, [Validators.required, Validators.min(0)]),
    estoqueMinimo: new FormControl(0, [Validators.required, Validators.min(0)]),
    descricao: new FormControl('', [Validators.required]),
  });

  constructor() {
    const produto = this.produto();
    if (produto) {
      this.formulario.setValue({
        preco: produto.preco,
        quantidade: produto.quantidade,
        estoqueMinimo: produto.estoqueMinimo,
        descricao: produto.descricao,
      });
    }
  }

  get status(): 'ok' | 'warn' | 'error' | null {
    const produto = this.produto();
    return produto ? statusEstoque(produto) : null;
  }

  salvar(): void {
    if (this.formulario.invalid || !this.produto()) {
      this.formulario.markAllAsTouched();
      return;
    }

    const dados = this.formulario.getRawValue();
    this.estoque.atualizar(this.id, {
      preco: dados.preco ?? 0,
      quantidade: dados.quantidade ?? 0,
      estoqueMinimo: dados.estoqueMinimo ?? 0,
      descricao: dados.descricao ?? '',
    });
    this.mensagem.set('Alterações salvas.');
  }

  excluir(): void {
    this.estoque.remover(this.id);
    void this.router.navigate(['/produtos']);
  }
}
