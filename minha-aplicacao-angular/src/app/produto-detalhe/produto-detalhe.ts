import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.html',
})
export class ProdutoDetalhe {
  private readonly route = inject(ActivatedRoute);
  readonly produtoId = this.route.snapshot.paramMap.get('id');
}
