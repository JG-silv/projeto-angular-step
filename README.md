# Projeto Angular STEP

Repositório de estudos práticos de Angular. Cada aula acrescenta conceitos ao
workspace [minha-aplicacao-angular](./minha-aplicacao-angular/), feito com
componentes standalone do Angular.

O workspace reúne as aulas de Angular até Route Guards: diretivas e listas,
ligação entre dados e interface, formulários, pipes, rotas, autenticação JWT e
controle de permissões. O painel administrativo também demonstra como combinar
uma lista tipada com pipes.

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
página. O `App` disponibiliza a navegação e o Router mostra a página
correspondente à rota atual.

```text
index.html
    │ contém o ponto de montagem <app-root>
    ▼
src/main.ts
    │ bootstrapApplication(App, appConfig)
    ▼
App (src/app/app.ts)
    │ fornece navegação e outlet
    ├── template: src/app/app.html
    └── RouterOutlet ──► componente selecionado em app.routes.ts
           ├── /produtos ──► Aula3
           ├── /produto/:id ──► detalhe (roleGuard)
           ├── /area-usuario ──► userGuard
           └── /painel-adm ──► authGuard + adminGuard
```

Um **componente** é uma parte reutilizável da interface. Neste projeto, cada
componente liga três responsabilidades:

- `*.ts`: estado e comportamento escrito em TypeScript;
- `*.html`: estrutura e expressões do template Angular;
- `*.css`: apresentação visual do componente.

As rotas importam os componentes standalone sob demanda. Os guards funcionais
decidem se o Angular pode ativar cada rota.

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
            ├── app.ts                 # componente raiz com navegação
            ├── app.html               # template principal
            ├── aula2/                 # @if, @for, @switch e ngClass
            ├── aula3/                 # binding, ngModel e pipes
            ├── painel-adm/            # lista de usuários e salários
            ├── guards/                # autenticação e autorização de rotas
            ├── services/
            │   ├── auth.service.ts    # login JWT e perfil atual
            │   └── usuario.ts         # busca usuários da Fake Store API
            ├── login/                 # formulário de login DummyJSON
            ├── produto-detalhe/       # exemplo protegido por isAdmin
            └── area-usuario/          # exemplo protegido pela role user
```

## Aula 5 — Serviços e consumo de API

O serviço `usuario.ts` usa `HttpClient` e `inject()` para buscar a lista de
usuários em `https://fakestoreapi.com/users`. O componente `PainelAdm` chama
`listarUsuarios()` durante a inicialização, trata carregamento e erro e exibe
nome, usuário e e-mail retornados pela API.

## Aula 6 — Route Guards

O guard funcional `authGuard` exige um token no `localStorage`; `adminGuard` e
`userGuard` consultam o perfil autenticado na DummyJSON e verificam sua role. O
`roleGuard` implementa o exercício de `isAdmin` para a rota de detalhes do
produto.

Para testar os guards de API, acesse **Login** e use a conta de exemplo
`emilys` / `emilyspass`. A rota de usuário exige `role === 'user'`, e o painel
exige `role === 'admin'`. A rota de produtos continua pública.

O token é salvo como `token` e a flag `isAdmin` é atualizada com a role recebida
da API. Essa flag serve apenas para demonstrar o guard do exercício: dados no
`localStorage` podem ser alterados pelo usuário e não substituem autorização no
servidor. Para simular a condição do exercício diretamente no navegador, use
`localStorage.setItem('isAdmin', 'true')` ou
`localStorage.removeItem('isAdmin')` no console do desenvolvedor.

## Branches das aulas

Use uma branch por aula para manter o histórico organizado. Confira a branch
atual com `git branch --show-current`. Para criar uma branch baseada na aula
anterior, estando na branch anterior:

```powershell
git fetch
git switch -c aula3-binding-pipes
```

Depois de conferir as alterações, elas podem ser salvas e enviadas ao remoto:

```powershell
git add .
git commit -m "aula 3 data binding e pipes"
git push -u origin aula3-binding-pipes
```

Se a branch já existir no remoto, primeiro atualize as referências com `git
fetch` e use `git switch aula3-binding-pipes` para mudar para ela.

## Testes e build

Os testes exercitam a renderização dos componentes, a atualização do nome
digitado, a alternância do estado do botão e a exibição dos usuários. Execute:

```powershell
npm test -- --watch=false
npm run build
```
