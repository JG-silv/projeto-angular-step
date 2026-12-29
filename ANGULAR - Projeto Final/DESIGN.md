# Design System — Controle de Estoque

## Direção visual

Interface limpa, clara e profissional, inspirada em painéis administrativos
modernos: fundo cinza claro, cartões brancos com borda suave, destaque índigo
para ações principais e semáforo de estoque (verde/âmbar/vermelho).

## Paleta (`src/styles.css`)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#f5f7fb` | Fundo da página |
| `--surface` | `#ffffff` | Cartões, navbar e tabelas |
| `--text` | `#101828` | Texto principal e títulos |
| `--muted` | `#667085` | Legendas, descrições e ajuda |
| `--primary` | `#4f46e5` | Botão primário, links, barras |
| `--primary-dark` | `#3730a3` | Hover do primário |
| `--primary-soft` | `#eef2ff` | Nav ativa, badge de sessão, trilha das barras |
| `--success` / `--success-soft` | `#059669` / `#ecfdf5` | Estoque disponível e confirmações |
| `--warning` / `--warning-soft` | `#d97706` / `#fffbeb` | Estoque baixo |
| `--danger` / `--danger-soft` | `#dc2626` / `#fef2f2` | Sem estoque e exclusão |
| `--border` | `#e4e7ec` | Bordas e divisórias |

## Tipografia

- Fonte: `Inter`, `Segoe UI`, `system-ui`, sem dependência externa.
- Títulos: `h1` 1.75rem, `h2` 1.35rem, `h3` 1.05rem, com `letter-spacing`
  levemente negativo.
- Corpo: 1rem, `line-height: 1.5`.
- Texto auxiliar: `.small` (0.85rem) e `.muted`.
- Monospace: `code` para nomes de rotas, operadores e chaves do localStorage.

## Espaçamento e forma

- `--radius: 14px` para cartões; `--radius-sm: 8px` para botões e campos.
- `--shadow: 0 6px 24px rgba(16, 24, 40, 0.06)` somente nos cartões.
- Grade: `gap: 1rem` entre cartões e `1.5rem` entre blocos da página.
- Largura útil: `1140px` centralizada; páginas com `padding: 2rem 1.25rem 3rem`.

## Componentes reutilizáveis

| Classe | Finalidade |
| --- | --- |
| `.page`, `.page-header` | Enquadramento e cabeçalho de cada rota |
| `.card` | Contêiner com borda, raio e sombra |
| `.grid-kpis`, `.grid-cards`, `.grid-2` | Grades responsivas com `auto-fit`/`minmax` |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger` | Ações |
| `.badge`, `.badge-ok`, `.badge-warn`, `.badge-error`, `.badge-info` | Status e perfil |
| `.toolbar` | Barra de busca/filtro |
| `.form-row` | Campos em linha que quebram em telas menores |
| `.bar-track`, `.bar-fill` | Gráfico de barras por categoria |
| `.table-wrap`, `table` | Tabelas com rolagem horizontal |

## Regras de estado

- **Estoque disponível:** `quantidade > estoqueMinimo` → `.badge-ok`.
- **Estoque baixo:** `0 < quantidade <= estoqueMinimo` → `.badge-warn`.
- **Sem estoque:** `quantidade === 0` → `.badge-error`.
- **Carregamento:** texto de status (`Carregando usuários...`,
  `Sincronizando...`) + botão desabilitado.
- **Erro:** `.error-text` com `role="alert"`, sem revelar dados sensíveis.
- **Sucesso:** `.success-message` / `.ok` com `role="status"`.

## Acessibilidade e responsividade

- Navegação com `nav[aria-label]` e `routerLinkActive`.
- Mensagens de status usam `role="status"` e `role="alert"`.
- Labels sempre associados aos campos; `formControlName` e `name` presentes.
- Grades usam `auto-fit` + `minmax`, sem media queries obrigatórias; tabelas
  rolam horizontalmente em telas estreitas.
- Contraste mínimo de 4.5:1 nos textos principais sobre fundo claro.

## Como evoluir o design

1. Troque as variáveis em `:root` para criar outro tema (ex.: `--primary: #0f766e`).
2. Crie `src/theme-dark.css` com outro conjunto de tokens e alterne uma classe
   no `<body>` a partir de um `signal` no `App`.
3. Extraia `.card`, `.btn` e `.badge` para componentes standalone se o projeto
   crescer, mantendo os tokens centralizados.
