// =============================================================================
// <gow-garage-shell modulo="pecas" titulo="Estoque">  ...conteúdo...  </gow-garage-shell>
//
// Cabeçalho (logo + Gow Garage), sidebar com os 5 itens, usuário logado e Sair.
// O conteúdo do módulo entra pelo slot padrão. Sidebar recolhe no celular.
// Atributos:
//   modulo   inicio | pecas | servicos | orcamentos | financeiro (item ativo)
//   titulo   texto opcional ao lado do nome no cabeçalho
//   publico  presente => não exige login (páginas de demonstração)
// =============================================================================
import { exigirLogin, usuario, sair } from './auth.js'
import logoNegativo from './assets/logo-h-neg.png'
import simboloNegativo from './assets/simbolo-neg.png'

const ICONES = {
  inicio:
    '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-6h4v6"/>',
  pecas:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  servicos:
    '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  orcamentos:
    '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h6M9.5 15.5h6M9.5 8.5h2"/>',
  financeiro:
    '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  sair: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
}

export const ITENS_MENU = [
  { id: 'inicio', nome: 'Início', href: '/' },
  { id: 'pecas', nome: 'Peças', href: '/pecas/' },
  { id: 'servicos', nome: 'Serviços', href: '/servicos/' },
  { id: 'orcamentos', nome: 'Orçamentos', href: '/orcamentos/' },
  { id: 'financeiro', nome: 'Financeiro', href: '/financeiro/' },
]

const icone = (nome) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`

const escapar = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const NOMES_EQUIPE = { pecas: 'Peças', servicos: 'Serviços', orcamentos: 'Orçamentos', financeiro: 'Financeiro' }

function rotuloRole(u) {
  if (!u) return ''
  if (u.role === 'admin') return 'Administrador'
  if (u.role === 'grupo') return u.grupo ? `Equipe · ${NOMES_EQUIPE[u.grupo] ?? u.grupo}` : 'Equipe'
  if (u.role === 'convidado') return 'Visitante'
  return u.role
}

function iniciais(nome) {
  const p = String(nome || '?').trim().split(/\s+/)
  return ((p[0]?.[0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase() || '?'
}

const CSS = /* css */ `
:host {
  --_amarelo: var(--gg-amarelo, #F8D208);
  --_preto: var(--gg-preto, #231F20);
  --_fundo: var(--gg-fundo, #F4F4F4);
  --_cab: 64px;
  --_lateral: 248px;
  display: block;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--_fundo);
  font-family: 'Raleway', Arial, sans-serif;
  color: var(--gg-texto, #333333);
}
* { box-sizing: border-box; }
a { color: inherit; text-decoration: none; }
button { font: inherit; cursor: pointer; }

header {
  position: sticky; top: 0; z-index: 30;
  height: var(--_cab);
  display: flex; align-items: center; gap: 14px;
  padding: 0 20px;
  background: #000;
  color: #fff;
  border-bottom: 3px solid var(--_amarelo);
}
.marca { display: flex; align-items: center; gap: 14px; min-width: 0; }
.marca img.logo { height: 26px; width: auto; display: block; }
.marca img.simbolo { height: 32px; width: 32px; display: none; }
.separador { width: 1px; height: 28px; background: #4a4a4a; }
.produto {
  font-family: 'Rajdhani', Arial, sans-serif; font-weight: 700;
  font-size: 22px; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap;
}
.produto span { color: var(--_amarelo); }
.titulo {
  font-family: 'Rajdhani', Arial, sans-serif; font-weight: 500; font-size: 18px;
  color: #bdbdbd; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.espaco { flex: 1; }
.usuario { display: flex; align-items: center; gap: 10px; min-width: 0; }
.avatar {
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--_amarelo); color: #000;
  display: grid; place-items: center;
  font-family: 'Rajdhani', Arial, sans-serif; font-weight: 700; font-size: 16px;
  flex: none;
}
.quem { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }
.quem strong { font-weight: 600; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.quem small { font-size: 12px; color: var(--_amarelo); text-transform: uppercase; letter-spacing: .05em; }
.btn-sair {
  display: inline-flex; align-items: center; gap: 6px;
  background: transparent; color: #fff;
  border: 1px solid #4a4a4a; border-radius: 6px; padding: 7px 12px; font-size: 14px;
}
.btn-sair:hover, .btn-sair:focus-visible { border-color: var(--_amarelo); color: var(--_amarelo); outline: none; }
.btn-menu {
  display: none; background: transparent; border: 0; color: #fff; padding: 6px; margin-left: -6px;
}

.corpo { display: grid; grid-template-columns: var(--_lateral) 1fr; min-height: calc(100dvh - var(--_cab)); }
nav {
  background: var(--_preto); color: #e8e8e8;
  padding: 18px 12px; display: flex; flex-direction: column; gap: 4px;
  position: sticky; top: var(--_cab); height: calc(100dvh - var(--_cab)); overflow-y: auto;
}
nav .rotulo {
  font-family: 'Rajdhani', Arial, sans-serif; font-weight: 600; font-size: 12px;
  text-transform: uppercase; letter-spacing: .14em; color: #8a8a8a; padding: 6px 12px 10px;
}
nav a {
  display: flex; align-items: center; gap: 12px;
  padding: 11px 12px; border-radius: 8px;
  font-weight: 500; font-size: 15px;
  border-left: 3px solid transparent;
  transition: background .15s, color .15s;
}
nav a:hover, nav a:focus-visible { background: #2f2a2b; color: #fff; outline: none; }
nav a[aria-current="page"] {
  background: var(--_amarelo); color: #000; font-weight: 700;
}
nav .rodape {
  margin-top: auto; padding: 16px 12px 4px; font-size: 12px; color: #8a8a8a;
  display: flex; align-items: center; gap: 8px; border-top: 1px solid #3a3536;
}
nav .rodape img { width: 22px; height: 22px; }
main { min-width: 0; padding: 28px clamp(16px, 3vw, 40px) 48px; }
.fundo-menu { display: none; }

@media (max-width: 900px) {
  header { padding: 0 12px; gap: 10px; }
  .btn-menu { display: inline-flex; }
  .marca img.logo, .separador { display: none; }
  .marca img.simbolo { display: block; }
  .titulo, .quem { display: none; }
  .btn-sair .texto { display: none; }
  .btn-sair { padding: 7px 9px; }
  .corpo { grid-template-columns: 1fr; }
  nav {
    position: fixed; z-index: 40; left: 0; top: var(--_cab);
    width: min(82vw, 300px); height: calc(100dvh - var(--_cab));
    transform: translateX(-100%); transition: transform .2s ease;
    box-shadow: 4px 0 24px rgba(0,0,0,.35);
  }
  :host([menu-aberto]) nav { transform: none; }
  :host([menu-aberto]) .fundo-menu {
    display: block; position: fixed; inset: var(--_cab) 0 0 0; z-index: 35; background: rgba(0,0,0,.45);
  }
  main { padding: 18px 14px 40px; }
}
@media (max-width: 420px) {
  .produto { font-size: 19px; }
}
`

export class GowGarageShell extends HTMLElement {
  static get observedAttributes() {
    return ['modulo', 'titulo', 'publico']
  }

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this._aoMudarAuth = () => this.render()
    this._aoTeclar = (e) => {
      if (e.key === 'Escape') this.removeAttribute('menu-aberto')
    }
  }

  connectedCallback() {
    if (!this.hasAttribute('publico')) exigirLogin()
    window.addEventListener('gowgarage:auth', this._aoMudarAuth)
    window.addEventListener('storage', this._aoMudarAuth)
    document.addEventListener('keydown', this._aoTeclar)
    this.render()
  }

  disconnectedCallback() {
    window.removeEventListener('gowgarage:auth', this._aoMudarAuth)
    window.removeEventListener('storage', this._aoMudarAuth)
    document.removeEventListener('keydown', this._aoTeclar)
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  render() {
    const ativo = this.getAttribute('modulo') || 'inicio'
    const titulo = this.getAttribute('titulo')
    const u = usuario()

    const itens = ITENS_MENU.map(
      (i) =>
        `<a href="${i.href}" part="item${i.id === ativo ? ' item-ativo' : ''}" ${
          i.id === ativo ? 'aria-current="page"' : ''
        }>${icone(i.id)}<span>${i.nome}</span></a>`
    ).join('')

    this.shadowRoot.innerHTML = `
      <style>${CSS}</style>
      <header part="cabecalho">
        <button class="btn-menu" type="button" aria-label="Abrir menu" aria-expanded="${this.hasAttribute('menu-aberto')}">${icone(this.hasAttribute('menu-aberto') ? 'fechar' : 'menu')}</button>
        <a class="marca" href="/" aria-label="Gow Garage — início">
          <img class="logo" src="${logoNegativo}" alt="GOW — Aprimorando Negócios" />
          <img class="simbolo" src="${simboloNegativo}" alt="GOW" />
          <span class="separador"></span>
          <span class="produto">Gow <span>Garage</span></span>
        </a>
        ${titulo ? `<span class="titulo">· ${escapar(titulo)}</span>` : ''}
        <span class="espaco"></span>
        ${
          u
            ? `<div class="usuario" part="usuario">
                 <span class="avatar" aria-hidden="true">${escapar(iniciais(u.nome))}</span>
                 <span class="quem"><strong>${escapar(u.nome)}</strong><small>${escapar(rotuloRole(u))}</small></span>
               </div>
               <button class="btn-sair" type="button" title="Sair">${icone('sair')}<span class="texto">Sair</span></button>`
            : ''
        }
      </header>
      <div class="corpo">
        <nav part="menu" aria-label="Módulos do Gow Garage">
          <div class="rotulo">Oficina</div>
          ${itens}
          <div class="rodape"><img src="${simboloNegativo}" alt="" />Gow Garage</div>
        </nav>
        <div class="fundo-menu"></div>
        <main part="conteudo"><slot></slot></main>
      </div>`

    this.shadowRoot.querySelector('.btn-menu').addEventListener('click', () => {
      this.toggleAttribute('menu-aberto')
      this.render()
    })
    this.shadowRoot.querySelector('.fundo-menu').addEventListener('click', () => {
      this.removeAttribute('menu-aberto')
      this.render()
    })
    this.shadowRoot.querySelector('.btn-sair')?.addEventListener('click', () => sair())
  }
}

if (!customElements.get('gow-garage-shell')) {
  customElements.define('gow-garage-shell', GowGarageShell)
}
