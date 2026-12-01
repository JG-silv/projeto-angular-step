import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  imports: [RouterLink],
  templateUrl: './produto-detalhe.html',
})
export class ProdutoDetalhe {
  private readonly route = inject(ActivatedRoute);
  readonly produtoId = this.route.snapshot.paramMap.get('id');
}
