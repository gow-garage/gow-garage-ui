# gow-garage-ui

Lib de UI do **Gow Garage** (Gow Academy). Ela entrega o layout padrão dos módulos
(cabeçalho, menu, usuário logado), o login via JWT do portal e o estilo da GOW, para
que os grupos foquem no módulo deles.

- `<gow-garage-shell>`: Web Component sem framework. Funciona em Vite puro, React e Vue.
- `api()`: `fetch` relativo ao módulo, que já envia `Authorization: Bearer` e manda para o login quando recebe 401.
- CSS base com as cores e fontes da GOW e componentes prontos (botão, tabela, card, formulário, badge de status).

## Instalação

```bash
npm i github:<owner>/gow-garage-ui#v1.0.0
```

Não precisa de registry: o `dist/` vai versionado no Git, dentro da tag.
O `<owner>` é a organização do GitHub do hands-on (`GITHUB_OWNER`).

## Uso — Vite puro

```html
<!-- index.html -->
<gow-garage-shell modulo="pecas" titulo="Estoque">
  <h1 class="gg-titulo">Peças</h1>
  <div class="gg-tabela-rolagem">
    <table class="gg-tabela" id="tabela"></table>
  </div>
</gow-garage-shell>
<script type="module" src="/src/main.js"></script>
```

```js
// src/main.js
import { api, usuario } from 'gow-garage-ui'   // registra o shell e injeta o CSS

const pecas = await api('api/pecas')                       // GET /pecas/api/pecas
await api('api/pecas', { method: 'POST', body: { nome: 'Filtro de óleo' } })
console.log(usuario().nome, usuario().role)
```

## Uso — React

```jsx
// main.jsx
import 'gow-garage-ui'
import { api } from 'gow-garage-ui'
import { useEffect, useState } from 'react'

export default function App() {
  const [pecas, setPecas] = useState([])
  useEffect(() => { api('api/pecas').then(setPecas) }, [])
  return (
    <gow-garage-shell modulo="pecas">
      <h1 className="gg-titulo">Peças</h1>
      <table className="gg-tabela">
        <tbody>{pecas.map(p => <tr key={p.id}><td>{p.nome}</td></tr>)}</tbody>
      </table>
    </gow-garage-shell>
  )
}
```

Para o TypeScript aceitar a tag no JSX (React 19), crie `src/gow-garage.d.ts`:

```ts
import 'react'
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'gow-garage-shell': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        modulo?: string; titulo?: string; publico?: boolean
      }
    }
  }
}
```

No **Vue**, avise o compilador que a tag é um custom element:
`vue({ template: { compilerOptions: { isCustomElement: t => t.startsWith('gow-garage-') } } })`.

## API

### `<gow-garage-shell>`

| Atributo | Valores | O que faz |
|---|---|---|
| `modulo` | `inicio` · `pecas` · `servicos` · `orcamentos` · `financeiro` | Item ativo no menu |
| `titulo` | texto | Aparece no cabeçalho, ao lado de "Gow Garage" (só no desktop) |
| `publico` | (presente) | Não exige login. Use só em páginas de demonstração |

- O menu leva a Início `/`, Peças `/pecas/`, Serviços `/servicos/`, Orçamentos `/orcamentos/` e Financeiro `/financeiro/`.
- O conteúdo do módulo vai no slot padrão, entre as tags.
- Abaixo de 900 px, o menu vira gaveta e abre pelo botão ☰.
- Para customizar, use os `::part()` `cabecalho`, `menu`, `item`, `item-ativo`, `usuario` e `conteudo`, ou as variáveis `--gg-amarelo`, `--gg-preto` e `--gg-fundo`.
- **Guarda de login:** quando o shell aparece na tela, ele lê `localStorage['gowgarage.token']`. Se o token não existir ou estiver vencido, redireciona para `/login?volta=<url atual>`.

### Funções (`import { ... } from 'gow-garage-ui'`)

| Função | Retorno | Descrição |
|---|---|---|
| `api(path, opts?)` | `Promise<any>` | `fetch` relativo ao módulo com `Authorization: Bearer`. Se `body` for objeto, vai como JSON. Resposta JSON vira objeto; 204 vira `null`. Status não-2xx lança `ErroApi`. Em 401, apaga o token e vai para o login. |
| `usuario()` | `{usuario, nome, role, grupo, expiraEm, claims}` ou `null` | Usuário logado, lido do token (o front não valida assinatura) |
| `token()` | `string` ou `null` | Token válido, ou seja, que existe e não venceu |
| `sair()` | — | Apaga o token e vai para `/login` |
| `exigirLogin()` | usuário ou `null` | A mesma guarda do shell, para usar em páginas sem o shell |
| `configurar({ base, loginUrl })` | — | Opcional. Troca a base do `api()` e a URL do login |
| `baseDoModulo()` | `string` | Base usada pelo `api()` |
| `salvarToken(t)`, `decodificar(jwt)`, `irParaLogin()` | | Usadas pelo portal e pelo modo dev |
| `ErroApi` | classe | Tem `status`, `message` e `dados` (corpo da resposta) |
| `CHAVE_TOKEN`, `MODULOS`, `ITENS_MENU` | constantes | |

**Opções do `api()`:** `method`, `headers`, `body` e o resto do `RequestInit`, mais:

| Opção | Descrição |
|---|---|
| `modulo: 'servicos'` | Chama outro módulo: a base vira `/servicos/` |
| `resposta` | `'auto'` (padrão), `'json'`, `'texto'` ou `'bruta'` (devolve o `Response`) |
| `semAuth: true` | Não envia o token e não redireciona em 401 |

**Base do módulo:** o padrão é o primeiro segmento do caminho, quando ele é um módulo
conhecido (`/pecas/...` → `/pecas/`). Fora disso, a base é `/` (portal e `npm run dev`
local, com proxy `/api`). Se preferir, fixe com
`configurar({ base: import.meta.env.BASE_URL })`.

### CSS (classes `gg-*`)

O CSS é injetado automaticamente ao importar a lib, junto com as fontes Rajdhani e
Raleway do Google Fonts. Também está em `gow-garage-ui/estilo.css`.

| Classe | Uso |
|---|---|
| `gg-titulo`, `gg-subtitulo`, `gg-texto-suave`, `gg-dinheiro` | Tipografia |
| `gg-btn` + `gg-btn-primario` / `-secundario` / `-perigo` / `-pequeno` | Botões |
| `gg-card` + `gg-card-destaque` / `gg-card-escuro`, `gg-numero` | Cards e indicadores |
| `gg-tabela-rolagem` > `table.gg-tabela`, `gg-num` | Tabela (cabeçalho amarelo, rolagem no celular) |
| `gg-form`, `gg-campo` (label + input/select/textarea + small), `gg-invalido`, `gg-largo`, `gg-acoes` | Formulário |
| `gg-badge gg-badge-<status>` | `rascunho` `aprovado` `em_execucao` `pronto` `entregue` `recusado` `pendente` `pago` `vencido` `ok` `erro` `alerta` |
| `gg-alerta` (+ `-erro`, `-ok`), `gg-vazio`, `gg-carregando` | Mensagens e estados |
| `gg-barra` (+ `gg-espaco`), `gg-grid`, `gg-pilha` | Layout |

## Desenvolvimento local nos grupos

No `npm run dev` não existe a tela `/login`. Quando não há token, o shell, rodando em
`localhost`, pede para **colar um token de DEV** (gerado com o `gerar-token-dev` do
template). Também dá para gravar o token direto no console do navegador:
`localStorage.setItem('gowgarage.token', '<token>')`.

## Desenvolvendo a lib

```bash
npm install
npm run dev     # demo em http://localhost:5173 (token FALSO gerado na página)
npm run build   # gera dist/ — FAZER COMMIT do dist/ antes de criar a tag
```

Sem Node instalado:
`podman run --rm -it -p 5173:5173 -v "$PWD":/app:Z -w /app node:22 sh -c "npm i && npx vite --host"`.

### Publicar uma versão

1. Ajuste `version` no `package.json` e rode `npm run build`.
2. `git add -A && git commit -m "v1.0.1" && git tag v1.0.1 && git push --follow-tags`.
3. Nos módulos: `npm i github:<owner>/gow-garage-ui#v1.0.1`.

Não crie script `prepare` no `package.json`. Com ele, o `npm` builda a lib na
instalação via GitHub, e a ideia é usar o `dist/` que já está na tag.
