// =============================================================================
// gow-garage-ui — lib de UI do Gow Garage (contrato §9)
//
//   import { api, usuario, token, sair } from 'gow-garage-ui'
//   <gow-garage-shell modulo="pecas"> ... </gow-garage-shell>
//
// Ao importar: registra o <gow-garage-shell>, injeta o CSS base (classes gg-*)
// e as fontes da marca (Rajdhani + Raleway, Google Fonts).
// =============================================================================
import estilo from './estilo.css?inline'
import './shell.js'

function injetarEstilo() {
  if (typeof document === 'undefined' || document.getElementById('gow-garage-ui-estilo')) return
  const fontes = document.createElement('link')
  fontes.rel = 'stylesheet'
  fontes.href =
    'https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap'
  const css = document.createElement('style')
  css.id = 'gow-garage-ui-estilo'
  css.textContent = estilo
  // no início do <head>: o CSS do módulo (carregado depois) tem prioridade
  document.head.prepend(fontes, css)
}
injetarEstilo()

export { api, ErroApi } from './api.js'
export {
  usuario,
  token,
  sair,
  exigirLogin,
  irParaLogin,
  salvarToken,
  decodificar,
  configurar,
  baseDoModulo,
  CHAVE_TOKEN,
  MODULOS,
} from './auth.js'
export { GowGarageShell, ITENS_MENU } from './shell.js'
