# Projeto Angular STEP

Repositório de estudos práticos de Angular. Cada aula acrescenta conceitos ao
workspace [minha-aplicacao-angular](./minha-aplicacao-angular/), feito com
componentes standalone do Angular.

Até a Aula 5, a aplicação apresenta componentes, diretivas, data binding, pipes,
navegação e consumo de API por serviço. O painel administrativo reúne
exercícios de listas tipadas e formatação de dados.

## Executar o projeto

Requisitos: Node.js compatível com a versão atual do Angular CLI e npm.

No PowerShell, entre na pasta da aplicação, instale as dependências e inicie o
servidor de desenvolvimento:

```powershell
cd .\minha-aplicacao-angular
npm install
npm start
```

Abra <http://localhost:4200/>. O servidor recompila a aplicação quando os
arquivos são alterados.

Comandos úteis, executados dentro de `minha-aplicacao-angular`:

| Comando | O que faz |
| --- | --- |
| `npm start` | Inicia o servidor local (`ng serve`). |
| `npm run build` | Compila a aplicação para distribuição. |
| `npm test -- --watch=false` | Executa os testes uma vez. |

## Como a aplicação Angular funciona

O Angular inicia no `src/main.ts`. Esse arquivo chama
`bootstrapApplication(App, appConfig)`, que monta o componente raiz `App` na
página. O `App` escolhe os componentes que pode usar e seu template inclui os
elementos que compõem a tela.

```text
index.html
    │ contém o ponto de montagem <app-root>
    ▼
src/main.ts
    │ bootstrapApplication(App, appConfig)
    ▼
App (src/app/app.ts)
    │ disponibiliza navegação e rotas
    ├── template: src/app/app.html
    └── RouterOutlet ──► componente selecionado em app.routes.ts
           ├── /produtos ──► Aula3
           ├── /produto/:id ──► ProdutoDetalhe
           └── /painel-adm ──► PainelAdm
```

Um **componente** é uma parte reutilizável da interface. Neste projeto, cada
componente liga três responsabilidades:

- `*.ts`: estado e comportamento escrito em TypeScript;
- `*.html`: estrutura e expressões do template Angular;
- `*.css`: apresentação visual do componente.

O componente raiz importa o `RouterOutlet` e `RouterLink`. As rotas carregam os
componentes standalone sob demanda conforme o caminho acessado.

## Conteúdo estudado

### Aula 1 — Fundamentos e componentes

Angular é um framework para construir interfaces web. A aplicação é organizada
em componentes: um componente pode conter outros componentes, formando uma
hierarquia.

```text
App (componente raiz)
    ├── Exemplo
    └── PainelAdm
```

Um componente standalone reúne classe, template, estilos e os imports de que
precisa. A propriedade `selector` define a etiqueta usada para incluí-lo, por
exemplo `<app-painel-adm />`.

### Aula 2 — Diretivas e listas

As estruturas de controle do template decidem o que renderizar:

- `@if` / `@else`: mostra conteúdo conforme uma condição;
- `@for`: cria elementos para cada item de uma coleção; `track` identifica cada
  item e `@empty` define o caso de lista vazia;
- `@switch` / `@case` / `@default`: escolhe um bloco conforme um valor.

```html
@if (estaLogado) {
  <p>Logado</p>
} @else {
  <p>Não logado</p>
}

@for (produto of produtos; track produto.id) {
  <li>{{ produto.nome }}</li>
} @empty {
  <li>Nenhum produto disponível</li>
}
```

Uma diretiva de atributo como `[ngClass]` altera uma característica do elemento
sem controlar se ele existe na tela:

```html
<p [ngClass]="{ logado: estaLogado }">Classe dinâmica</p>
```

### Aula 3 — Data Binding e Pipes

Data Binding conecta o estado do componente ao template ou conecta uma ação do
usuário a um método. A direção da seta ajuda a entender cada forma:

```text
Interpolação:       componente ──► template
                    {{ nome }}

Property Binding:   componente ──► propriedade HTML
                    [disabled]="botaoDesabilitado"

Event Binding:      evento do template ──► método do componente
                    (click)="habilitarDesabilitarBotao()"

Two-Way Binding:    componente ◄────► campo de formulário
                    [(ngModel)]="nome"
```

Exemplo completo desta aplicação:

```html
<h2>{{ nome | uppercase }}</h2>
<input [(ngModel)]="nome" />
<button (click)="habilitarDesabilitarBotao()">Alternar botão</button>
<button (click)="mostrarMensagem()" [disabled]="botaoDesabilitado">
  Exibir mensagem
</button>
```

O `FormsModule` habilita `[(ngModel)]`. Ao digitar no campo, o valor de `nome`
no componente muda; ao mudar a propriedade, o template também se atualiza.
`(click)` chama um método e `[disabled]` envia o valor do componente para a
propriedade nativa do botão.

**Pipes** formatam valores durante a exibição, sem precisar alterar o dado
original no componente. O símbolo `|` encaminha o valor ao pipe:

```html
{{ nome | uppercase }}
{{ hoje | date: 'dd/MM/yyyy' : '' : 'pt-BR' }}
{{ preco | currency: 'BRL' : 'symbol' : '1.2-2' : 'pt-BR' }}
```

Neste projeto, o painel administrativo usa uma interface TypeScript para
descrever cada usuário e exibe o nome em maiúsculas e o salário em reais:

```text
Usuario { id, nome, email, salario }
       │
       ▼
@for (usuario of usuarios; track usuario.id)
       ├── usuario.nome    ──► uppercase ──► texto na tela
       └── usuario.salario ──► currency  ──► valor em BRL
```

### O que acontece quando o usuário interage?

```text
Pessoa digita no input
       │
       ▼
[(ngModel)] atualiza `nome`
       │
       ├──► interpolação mostra "Nome digitado: ..."
       └──► pipe uppercase atualiza o título

Pessoa clica no botão
       │
       ▼
(click) chama o método no componente
       │
       ▼
`botaoDesabilitado` muda
       │
       ▼
[disabled] atualiza o botão na tela
```

O Angular coordena essa atualização: a classe mantém os dados e a lógica, e o
template declara como apresentar o estado. Não é necessário procurar e alterar
manualmente cada elemento HTML.

## Estrutura relevante

```text
projeto-angular-step/
├── README.md
└── minha-aplicacao-angular/
    ├── package.json
    └── src/
        ├── main.ts
        └── app/
            ├── app.ts                 # componente raiz e navegação
            ├── app.html               # template principal
            ├── aula2/                 # @if, @for, @switch e ngClass
            ├── aula3/                 # binding, ngModel e pipes
            ├── painel-adm/            # lista de usuários e salários
            ├── produto-detalhe/       # leitura de parâmetro da rota
            └── services/usuario.ts    # busca usuários da Fake Store API
```

## Aula 4 — Navegação

O `app.routes.ts` define as páginas de produtos, detalhes e painel
administrativo. O `RouterOutlet` renderiza a rota atual, `RouterLink` navega
sem recarregar a página e o componente de detalhes lê o parâmetro `id` da URL.

## Aula 5 — Serviços e consumo de API

O serviço `Usuario` usa `HttpClient` para buscar usuários em
`https://fakestoreapi.com/users`. `PainelAdm` injeta o serviço, apresenta os
estados de carregamento e erro e exibe nome, username e e-mail. O
`provideHttpClient()` é configurado em `app.config.ts`.

## Branches das aulas

Cada aula tem uma branch própria, criada a partir da aula anterior. O histórico
publicado segue `aula1-angular` → `aula2-diretivas` →
`aula3-binding-pipes` → `aula4-navegacao` →
`aula5-servicos-di-http-navegacao` → `aula6-guards` →
`aula7-ciclo-vida-comunicacao` → `aula8-formularios` →
`aula9-rxjs-operadores`. Confira a atual com `git branch --show-current`.
Para criar a branch da aula 9:

```powershell
git fetch
git switch aula8-formularios
git switch -c aula9-rxjs-operadores
```

Depois de conferir as alterações, salve e envie a branch da aula:

```powershell
git add .
git commit -m "aula 9 rxjs e operadores"
git push -u origin aula9-rxjs-operadores
```

Se a branch já existir no remoto, primeiro atualize as referências com `git
fetch` e use `git switch aula9-rxjs-operadores` para mudar para ela.

## Testes e build

Os testes exercitam a renderização dos componentes, a atualização do nome
digitado, a alternância do estado do botão, a exibição dos usuários e a chamada
HTTP do serviço. Execute:

```powershell
npm test -- --watch=false
npm run build
```

## Aula 6 — Guards e autenticação

Guardiões de rota são funções `CanActivateFn` que decidem se a navegação é
permitida. No Angular moderno, a injeção de dependência acontece com `inject()`:

```ts
export const authGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);

  if (!localStorage.getItem('token')) {
    return router.createUrlTree(['/login'], {
      queryParams: { returnUrl: state.url },
    });
  }

  return true;
};
```

- `authGuard`: exige `token` no `localStorage` e redireciona para `/login`.
- `roleGuard` (dever de casa): exige `localStorage.setItem('isAdmin', 'true')`
  para liberar `/produto/:id`, redirecionando para `/produtos` caso contrário.
- `adminGuard` (aula 6.1): confirma `role === 'admin'` na API DummyJSON
  (`GET /auth/me`) antes de liberar `/painel-adm`.

O componente `Formulario` (`/login`) usa formulário template-driven para
autenticar na DummyJSON e guardar o `accessToken` como `token`. A página também
tem botões de simulação para testar `token` e `isAdmin` pelo `localStorage`
sem depender da API. Credenciais públicas de teste: `emilys` / `emilyspass`.

Guards no front-end melhoram a experiência de navegação, mas a autorização
real precisa ser validada no servidor.

[TRABALHO-EXEMPLO.txt](./TRABALHO-EXEMPLO.txt) reúne o resumo das aulas 1 a 8
e o roteiro de estudo.

## Aula 7 — Ciclo de vida e comunicação entre componentes

A rota `/componente-pai` demonstra a hierarquia de componentes:

```text
ComponentePai (ngOnInit, ngOnDestroy)
    │ @Input() nomeUsuario
    ▼
ComponenteFilho (ngOnChanges)
    │ @Output() mensagemEnviada
    ▼
ComponentePai.receberMensagem()
```

`@Input()` envia dados do pai para o filho, `@Output()` com `EventEmitter`
permite que o filho avise o pai, e os hooks `ngOnChanges`, `ngOnInit` e
`ngOnDestroy` mostram o ciclo de vida no console do navegador.

## Aula 8 — Formulários

A aplicação usa os dois modelos de formulário do Angular:

- **Template-driven** (`/login`): `FormsModule`, `ngForm`, `[(ngModel)]` e
  `required`, com `name` em cada campo;
- **Reactive Forms** (`/cadastro`): `ReactiveFormsModule`, `FormGroup`,
  `FormControl`, `formControlName` e validadores (`required`, `email`,
  `minLength`).

No formulário reativo, a estrutura e as regras ficam no TypeScript:

```ts
formulario = new FormGroup({
  nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
  email: new FormControl('', [Validators.required, Validators.email]),
  senha: new FormControl('', [Validators.required, Validators.minLength(6)]),
});
```

Antes de enviar, `formulario.invalid` e `markAllAsTouched()` exibem os erros
e impedem o envio de dados inválidos.

## Aula 9 — RxJS e operadores

RxJS trabalha com fluxos assíncronos (Observables). O exercício da rota
`/rxjs-busca` usa `FormControl.valueChanges` para escutar o campo de busca:

```ts
this.campoBusca.valueChanges.pipe(
  debounceTime(500),
  tap((valor) => console.log('Buscando:', valor)),
  switchMap((valor) =>
    this.http.get<Product[]>('https://fakestoreapi.com/products').pipe(
      map((produtos) => produtos.filter((p) => p.title.includes(valor ?? ''))),
    ),
  ),
).subscribe((produtos) => this.resultados.set(produtos));
```

- `valueChanges`: emite o valor digitado;
- `debounceTime(500)`: espera o usuário parar de digitar;
- `tap`: efeito colateral para debug/loading;
- `switchMap`: cancela a requisição anterior e mantém só a última;
- `map`: transforma os dados recebidos.

**Dever de casa** (`/rxjs-filtro-local`): `debounceTime`, `filter` e `map`
filtram uma lista local de produtos por nome ou categoria, sem HTTP.

Signals e RxJS são complementares: o RxJS controla o fluxo assíncrono e os
Signals (`signal()`, `.set()`, `resultados()`) guardam o estado exibido no
template.
