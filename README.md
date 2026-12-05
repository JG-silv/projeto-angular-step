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
`aula5-servicos-di-http-navegacao`. Confira a atual com
`git branch --show-current`. Para criar a branch da aula 5:

```powershell
git fetch
git switch aula4-navegacao
git switch -c aula5-servicos-di-http-navegacao
```

Depois de conferir as alterações, salve e envie a branch da aula:

```powershell
git add .
git commit -m "aula 5 servicos di http navegacao"
git push -u origin aula5-servicos-di-http-navegacao
```

Se a branch já existir no remoto, primeiro atualize as referências com `git
fetch` e use `git switch aula5-servicos-di-http-navegacao` para mudar para ela.

## Testes e build

Os testes exercitam a renderização dos componentes, a atualização do nome
digitado, a alternância do estado do botão, a exibição dos usuários e a chamada
HTTP do serviço. Execute:

```powershell
npm test -- --watch=false
npm run build
```

## Aulas 6–8 — guards, comunicação e formulários

### Aula 6 e 6.1 — autenticação e autorização

`/login` usa o componente `Formulario`, com um formulário template-driven
(`FormsModule`, `ngForm` e `[(ngModel)]`) para `username` e `password`. O
serviço `Auth` envia as credenciais para `POST https://dummyjson.com/auth/login`
e guarda o `accessToken` retornado.

`/painel-adm` exige um token e uma resposta da API indicando `role: "admin"`.
O guard consulta `GET https://dummyjson.com/auth/me` com
`Authorization: Bearer <token>` antes de liberar o painel. A rota de detalhe
do produto também demonstra os guards de autenticação e perfil. Credenciais
públicas para teste: `emilys` / `emilyspass`.

Os guards no front-end melhoram o fluxo de navegação, mas não substituem a
autorização no servidor. Uma API de produção deve aplicar as permissões e
validar o token do lado do servidor.

### Aula 7 — ciclo de vida e comunicação

Abra `/componente-pai`. O pai envia `nomeUsuario` ao filho com `@Input()` e
recebe um evento `@Output()`. O filho demonstra `ngOnChanges`; o pai demonstra
`ngOnInit` e `ngOnDestroy` no console do navegador.

### Aula 8 — formulários

`/cadastro` demonstra Reactive Forms com `FormGroup`, `FormControl` e
validadores para nome, email e senha. O formulário de login continua sendo
template-driven conforme o exercício da aula, para praticar `ngModel` junto
com as aulas 6 e 6.1.

O arquivo [TRABALHO-EXEMPLO.txt](./TRABALHO-EXEMPLO.txt) contém o resumo das
aulas e roteiro de estudo.
