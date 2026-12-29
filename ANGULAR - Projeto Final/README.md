# Controle de Estoque — Angular STEP (Projeto Final)

Aplicação final do curso, pronta para você rodar, explorar e continuar
desenvolvendo no seu ritmo. Reúne os conceitos das aulas 1 a 9 em um caso real
de gestão de estoque.

## Como executar

Requisitos: Node.js e npm (Angular CLI 21).

```powershell
cd "ANGULAR - Projeto Final"
npm install
npm start
```

Abra <http://localhost:4200/>. Outros comandos:

```powershell
npm test -- --watch=false
npm run build
```

## Rotas e acesso

| Rota | Tela | Guard |
| --- | --- | --- |
| `/dashboard` | KPIs, distribuição por categoria e itens críticos | — |
| `/produtos` | Lista, busca reativa, filtro e cadastro | — |
| `/produto/:id` | Detalhe e edição do produto | — |
| `/painel-adm` | Usuários da Fake Store API e restauração de dados | `authGuard` + `roleGuard` |
| `/login` | Login template-driven e simulação de perfis | — |

Para liberar o painel, abra `/login` e use **Simular admin** (ou digite
usuário `admin` e qualquer senha). Isso grava `token` e `isAdmin=true` no
`localStorage`, exatamente como nos exercícios da aula 6.

## Onde cada aula aparece

| Aula | Conceito | Arquivo |
| --- | --- | --- |
| 1 | Componente e hierarquia | `app/`, `features/`, `shared/` |
| 2 | `@if`, `@for`, `@switch`, `[ngClass]` | `features/dashboard/`, `features/produtos/` |
| 3 | Interpolação, property/event binding, pipes | `shared/components/card-produto/` |
| 4 | Rotas lazy, `routerLink`, parâmetro `:id` | `app.routes.ts`, `features/produto-detalhe/` |
| 5 | Serviços, `inject()`, `HttpClient`, Signals | `core/services/`, `features/painel-adm/` |
| 6 | `CanActivateFn`, `authGuard`, `roleGuard` | `core/guards/`, `features/login/` |
| 7 | `@Input()`, `@Output()`, ciclo de vida | `shared/components/card-produto/` |
| 8 | Template-driven e Reactive Forms | `features/login/`, `features/produtos/` |
| 9 | `debounceTime`, `map`, `filter`, `switchMap` | `features/produtos/produtos.ts` |

## Estrutura

```text
src/
├── styles.css                       # design system (tokens, botões, cards, tabelas)
└── app/
    ├── app.ts | app.html | app.css  # shell, navegação e sessão
    ├── app.config.ts                # provideRouter + provideHttpClient
    ├── app.routes.ts                # rotas com lazy loading e guards
    ├── core/
    │   ├── models.ts                # interfaces e statusEstoque()
    │   ├── guards/                  # auth.guard.ts e role.guard.ts
    │   └── services/                # estoque, auth e Fake Store API
    ├── shared/components/
    │   └── card-produto/            # @Input produto + @Output remover
    └── features/
        ├── dashboard/
        ├── produtos/
        ├── produto-detalhe/
        ├── painel-adm/
        └── login/
```

## Roteiro para você continuar à mão

1. **Entenda o fluxo:** `app.html` → `router-outlet` → rota → componente →
   serviço → `signal` → template.
2. **Mude o visual:** altere as variáveis em `src/styles.css` (paleta, raio e
   sombra) e veja a interface inteira mudar.
3. **Exercite Signals:** em `Estoque`, adicione um filtro por status e mostre o
   total no `Dashboard`.
4. **Exercite RxJS:** em `Produtos`, troque `debounceTime(250)` por `500` e
   observe o atraso da busca.
5. **Exercite guards:** remova o `token` no console
   (`localStorage.removeItem('token')`) e tente acessar `/painel-adm`.
6. **Exercite formulários:** adicione um validador `maxLength` ao nome do
   produto e exiba a mensagem no template.
7. **Próximas features sugeridas:** paginação, ordenação por preço, exportar
   CSV, gráfico com biblioteca, tema escuro e back-end real com JWT.

Consulte [DESIGN.md](./DESIGN.md) para a paleta, tipografia, componentes e
padrões visuais do projeto.
