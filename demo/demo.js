// DEMO — gera um token FALSO (assinatura "demo") só para ver o shell funcionando.
// Nenhuma API do Gow Garage aceita este token.
const PERFIS = {
  grupo1: { sub: 'grupo1', name: 'Grupo 1 — Peças', role: 'grupo', grupo: 'pecas' },
  admin: { sub: 'admin', name: 'Lucas Leandro', role: 'admin', grupo: '' },
  convidado: { sub: 'convidado', name: 'Convidado', role: 'convidado', grupo: '' },
}

const b64url = (obj) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(obj))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

function tokenFake(perfil, expiraEmSeg = 8 * 3600) {
  const agora = Math.floor(Date.now() / 1000)
  const header = { alg: 'RS256', typ: 'JWT', kid: 'demo' }
  const payload = { ...PERFIS[perfil], iss: 'gow-garage', aud: 'gow-garage-api', iat: agora, exp: agora + expiraEmSeg }
  return `${b64url(header)}.${b64url(payload)}.demo`
}

// grava o token ANTES de carregar a lib (o shell verifica ao aparecer na tela).
// Exceção: logo depois do botão "Simular token expirado".
if (sessionStorage.getItem('demo.expirar')) sessionStorage.removeItem('demo.expirar')
else localStorage.setItem('gowgarage.token', tokenFake('grupo1'))

const { salvarToken, baseDoModulo, usuario } = await import('../src/index.js')

document.querySelector('#perfil').addEventListener('change', (e) => salvarToken(tokenFake(e.target.value)))
document.querySelector('#expirar').addEventListener('click', () => {
  salvarToken(tokenFake('grupo1', -3600))
  sessionStorage.setItem('demo.expirar', '1')
  location.reload() // o shell vê o token vencido e manda para o login
})
const u = usuario()
document.querySelector('#info-base').textContent =
  `api() usaria a base "${baseDoModulo()}" · usuário: ${u?.usuario} (${u?.role}) · expira ${u?.expiraEm?.toLocaleString('pt-BR')}`
