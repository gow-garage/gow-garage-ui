// =============================================================================
// Autenticação no front (contrato §5)
//   - token JWT no localStorage, chave "gowgarage.token" (mesmo domínio => vale
//     para todos os módulos)
//   - o front só DECODIFICA o token (nome, role, validade). Quem valida a
//     assinatura é a API de cada módulo.
// =============================================================================

export const CHAVE_TOKEN = 'gowgarage.token'

const config = {
  loginUrl: '/login',
  base: null, // null = detectar pelo caminho (ver baseDoModulo)
}

/** Módulos conhecidos (primeiro segmento do caminho público). */
export const MODULOS = ['pecas', 'servicos', 'orcamentos', 'financeiro']

/**
 * Ajusta a lib. Opcional — os padrões servem para o cluster.
 * @param {{ base?: string, loginUrl?: string }} opcoes
 */
export function configurar(opcoes = {}) {
  if (opcoes.base !== undefined) config.base = opcoes.base
  if (opcoes.loginUrl !== undefined) config.loginUrl = opcoes.loginUrl
}

function lerStorage() {
  try {
    return localStorage.getItem(CHAVE_TOKEN)
  } catch {
    return null
  }
}

function base64UrlParaTexto(parte) {
  const b64 = parte.replace(/-/g, '+').replace(/_/g, '/')
  const preenchido = b64 + '='.repeat((4 - (b64.length % 4)) % 4)
  const binario = atob(preenchido)
  const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

/** Decodifica o payload do JWT (SEM validar assinatura). null se inválido. */
export function decodificar(jwt) {
  if (!jwt || typeof jwt !== 'string') return null
  const partes = jwt.split('.')
  if (partes.length !== 3) return null
  try {
    return JSON.parse(base64UrlParaTexto(partes[1]))
  } catch {
    return null
  }
}

function valido(claims) {
  if (!claims) return false
  // 30 s de folga para relógio do celular adiantado/atrasado
  if (typeof claims.exp === 'number' && claims.exp * 1000 < Date.now() - 30_000) return false
  return true
}

/** Token atual se existir e não estiver expirado; senão null. */
export function token() {
  const t = lerStorage()
  return valido(decodificar(t)) ? t : null
}

/** Usuário logado (a partir das claims do token) ou null. */
export function usuario() {
  const t = token()
  if (!t) return null
  const c = decodificar(t)
  return {
    usuario: c.sub ?? '',
    nome: c.name ?? c.sub ?? '',
    role: c.role ?? '',
    grupo: c.grupo ?? '',
    expiraEm: typeof c.exp === 'number' ? new Date(c.exp * 1000) : null,
    claims: c,
  }
}

/** Grava o token (usado pela tela de login do portal e pelo modo dev). */
export function salvarToken(novo) {
  try {
    localStorage.setItem(CHAVE_TOKEN, novo)
  } catch {
    /* navegador sem storage: nada a fazer */
  }
  window.dispatchEvent(new CustomEvent('gowgarage:auth'))
}

function limparToken() {
  try {
    localStorage.removeItem(CHAVE_TOKEN)
  } catch {
    /* ignora */
  }
  window.dispatchEvent(new CustomEvent('gowgarage:auth'))
}

function ehLocalhost() {
  return ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
}

/** Vai para a tela de login, voltando para a página atual depois. */
export function irParaLogin() {
  // Desenvolvimento local (npm run dev do grupo): não existe /login.
  // Deixa colar um token gerado pelo "gerar-token-dev".
  if (ehLocalhost() && !location.pathname.startsWith(config.loginUrl)) {
    const colado = window.prompt(
      'Gow Garage (dev local): cole um token de DEV (gerar-token-dev)\n' +
        'ou deixe vazio para ir à tela de login.'
    )
    if (colado && valido(decodificar(colado.trim()))) {
      salvarToken(colado.trim())
      location.reload()
      return
    }
  }
  location.href = config.loginUrl + '?volta=' + encodeURIComponent(location.href)
}

/** Garante que há token válido; senão redireciona ao login. Retorna o usuário. */
export function exigirLogin() {
  const u = usuario()
  if (!u) {
    irParaLogin()
    return null
  }
  return u
}

/** Sai: apaga o token e vai para o login (sem "volta"). */
export function sair() {
  limparToken()
  location.href = config.loginUrl
}

/**
 * Caminho base do módulo atual, terminado em "/".
 * Ordem: configurar({ base }) > primeiro segmento do caminho, se for um módulo
 * conhecido (/pecas/...) > "/" (portal e npm run dev local).
 */
export function baseDoModulo() {
  if (config.base) return config.base.endsWith('/') ? config.base : config.base + '/'
  const primeiro = location.pathname.split('/')[1]
  return MODULOS.includes(primeiro) ? `/${primeiro}/` : '/'
}

export { limparToken as _limparToken }
