// =============================================================================
// api(path, opts) — fetch RELATIVO ao módulo, com Authorization: Bearer.
//
//   await api('api/pecas')                       // GET  /pecas/api/pecas
//   await api('api/pecas', { method: 'POST', body: { nome: 'Filtro' } })
//   await api('api/servicos', { modulo: 'servicos' })  // outro módulo
//
// - body objeto => JSON (Content-Type: application/json)
// - resposta JSON => objeto; texto => string; 204 => null
// - erro HTTP => lança ErroApi (status, dados)
// - 401 => apaga o token e vai para o login
// =============================================================================
import { baseDoModulo, irParaLogin, token, _limparToken } from './auth.js'

export class ErroApi extends Error {
  constructor(status, mensagem, dados) {
    super(mensagem)
    this.name = 'ErroApi'
    this.status = status
    this.dados = dados
  }
}

function montarUrl(path, modulo) {
  if (/^https?:\/\//i.test(path)) return path
  const base = modulo ? `/${modulo}/` : baseDoModulo()
  return base + String(path).replace(/^\/+/, '')
}

export async function api(path, opts = {}) {
  const { modulo, resposta = 'auto', semAuth = false, body, headers, ...resto } = opts
  const h = new Headers(headers || {})
  if (!h.has('Accept')) h.set('Accept', 'application/json')

  let corpo = body
  const ehObjeto =
    body !== undefined &&
    body !== null &&
    typeof body === 'object' &&
    !(body instanceof FormData) &&
    !(body instanceof Blob) &&
    !(body instanceof URLSearchParams) &&
    !(body instanceof ArrayBuffer)
  if (ehObjeto) {
    corpo = JSON.stringify(body)
    if (!h.has('Content-Type')) h.set('Content-Type', 'application/json')
  }

  if (!semAuth) {
    const t = token()
    if (t) h.set('Authorization', `Bearer ${t}`)
  }

  const r = await fetch(montarUrl(path, modulo), { ...resto, headers: h, body: corpo })

  if (r.status === 401 && !semAuth) {
    _limparToken()
    irParaLogin()
    throw new ErroApi(401, 'Sessão expirada — faça login novamente.', null)
  }

  if (resposta === 'bruta') return r

  const tipo = r.headers.get('Content-Type') || ''
  let dados = null
  if (r.status !== 204 && r.status !== 205) {
    const texto = await r.text()
    if (texto && (resposta === 'json' || (resposta === 'auto' && tipo.includes('json')))) {
      try {
        dados = JSON.parse(texto)
      } catch {
        dados = texto
      }
    } else {
      dados = texto || null
    }
  }

  if (!r.ok) {
    const msg =
      (dados && typeof dados === 'object' && (dados.erro || dados.title || dados.message)) ||
      (typeof dados === 'string' && dados) ||
      `HTTP ${r.status}`
    throw new ErroApi(r.status, msg, dados)
  }
  return dados
}
