const estilo = `/* =============================================================================
   Gow Garage UI — estilo base (identidade GOW)
   Cores: amarelo #F8D208, preto #231F20, branco. Títulos Rajdhani, texto Raleway.
   Tudo prefixado com "gg-" para não brigar com o CSS de vocês.
   ========================================================================== */
:root {
  --gg-amarelo: #F8D208;
  --gg-amarelo-escuro: #D9B600;
  --gg-amarelo-claro: #FEF6C7;
  --gg-preto: #231F20;
  --gg-preto-puro: #000000;
  --gg-branco: #FFFFFF;
  --gg-fundo: #F4F4F4;
  --gg-borda: #D9D9D9;
  --gg-texto: #333333;
  --gg-texto-suave: #6B6B6B;
  /* cores de STATUS (funcionais, não são cor de marca) */
  --gg-ok: #1E8E4E;
  --gg-ok-claro: #DFF3E7;
  --gg-erro: #C62828;
  --gg-erro-claro: #FBE3E3;
  --gg-alerta: #B26A00;
  --gg-alerta-claro: #FFF0D6;
  --gg-fonte-titulo: 'Rajdhani', Arial, sans-serif;
  --gg-fonte-texto: 'Raleway', Arial, sans-serif;
  --gg-raio: 10px;
  --gg-sombra: 0 1px 2px rgba(0, 0, 0, .06), 0 4px 16px rgba(0, 0, 0, .06);
}

body {
  margin: 0;
  font-family: var(--gg-fonte-texto);
  color: var(--gg-texto);
  background: var(--gg-fundo);
  -webkit-font-smoothing: antialiased;
}

/* ---------- Tipografia ---------- */
.gg-titulo, .gg-subtitulo { font-family: var(--gg-fonte-titulo); color: var(--gg-preto); margin: 0 0 16px; }
.gg-titulo {
  font-weight: 700; font-size: clamp(24px, 3.2vw, 32px); text-transform: uppercase; letter-spacing: .03em;
  display: flex; align-items: center; gap: 12px;
}
.gg-titulo::before { content: ''; width: 14px; height: 14px; background: var(--gg-amarelo); flex: none; }
.gg-subtitulo { font-weight: 600; font-size: 20px; }
.gg-texto-suave { color: var(--gg-texto-suave); }
.gg-dinheiro { font-variant-numeric: tabular-nums; white-space: nowrap; }

/* ---------- Layout ---------- */
.gg-barra { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 20px; }
.gg-barra > .gg-espaco { flex: 1; }
.gg-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
.gg-pilha > * + * { margin-top: 16px; }

/* ---------- Card ---------- */
.gg-card {
  background: var(--gg-branco); border: 1px solid var(--gg-borda); border-radius: var(--gg-raio);
  padding: 20px; box-shadow: var(--gg-sombra);
}
.gg-card > h2, .gg-card > h3, .gg-card-titulo {
  font-family: var(--gg-fonte-titulo); font-weight: 700; font-size: 19px; color: var(--gg-preto);
  margin: 0 0 12px; text-transform: uppercase; letter-spacing: .03em;
}
.gg-card-destaque { border-top: 4px solid var(--gg-amarelo); }
.gg-card-escuro { background: var(--gg-preto); color: #fff; border-color: var(--gg-preto); }
.gg-card-escuro > h2, .gg-card-escuro > h3, .gg-card-escuro .gg-card-titulo { color: var(--gg-amarelo); }
.gg-numero { font-family: var(--gg-fonte-titulo); font-weight: 700; font-size: 34px; line-height: 1.1; }

/* ---------- Botões ---------- */
.gg-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 40px; padding: 8px 18px;
  font-family: var(--gg-fonte-titulo); font-weight: 700; font-size: 16px; letter-spacing: .04em; text-transform: uppercase;
  border-radius: 8px; border: 2px solid var(--gg-preto);
  background: var(--gg-preto); color: var(--gg-branco);
  cursor: pointer; text-decoration: none; transition: background .15s, color .15s, border-color .15s;
}
.gg-btn:hover { background: #000; }
.gg-btn:focus-visible { outline: 3px solid var(--gg-amarelo); outline-offset: 2px; }
.gg-btn:disabled { opacity: .5; cursor: not-allowed; }
.gg-btn-primario { background: var(--gg-amarelo); border-color: var(--gg-amarelo); color: var(--gg-preto-puro); }
.gg-btn-primario:hover { background: var(--gg-amarelo-escuro); border-color: var(--gg-amarelo-escuro); }
.gg-btn-secundario { background: transparent; color: var(--gg-preto); }
.gg-btn-secundario:hover { background: var(--gg-preto); color: #fff; }
.gg-btn-perigo { background: var(--gg-erro); border-color: var(--gg-erro); }
.gg-btn-perigo:hover { background: #9f1f1f; }
.gg-btn-pequeno { min-height: 32px; padding: 4px 12px; font-size: 14px; }

/* ---------- Formulário ---------- */
.gg-form { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
.gg-form .gg-largo, .gg-form .gg-acoes { grid-column: 1 / -1; }
.gg-acoes { display: flex; gap: 10px; flex-wrap: wrap; justify-content: flex-end; }
.gg-campo { display: flex; flex-direction: column; gap: 6px; }
.gg-campo > label, .gg-rotulo { font-weight: 600; font-size: 14px; color: var(--gg-preto); }
.gg-input, .gg-campo input, .gg-campo select, .gg-campo textarea {
  font: inherit; font-size: 16px; /* 16px evita zoom no iPhone */
  padding: 10px 12px; border: 1px solid var(--gg-borda); border-radius: 8px;
  background: var(--gg-branco); color: var(--gg-texto); width: 100%; box-sizing: border-box;
}
.gg-input:focus, .gg-campo input:focus, .gg-campo select:focus, .gg-campo textarea:focus {
  outline: none; border-color: var(--gg-preto); box-shadow: 0 0 0 3px rgba(248, 210, 8, .55);
}
.gg-campo small { color: var(--gg-texto-suave); font-size: 13px; }
.gg-campo.gg-invalido input, .gg-campo.gg-invalido select { border-color: var(--gg-erro); }
.gg-campo.gg-invalido small { color: var(--gg-erro); }

/* ---------- Tabela ---------- */
.gg-tabela-rolagem { overflow-x: auto; border: 1px solid var(--gg-borda); border-radius: var(--gg-raio); background: #fff; }
.gg-tabela { width: 100%; border-collapse: collapse; font-size: 15px; background: #fff; }
.gg-tabela th {
  background: var(--gg-amarelo); color: var(--gg-preto-puro); text-align: left;
  font-family: var(--gg-fonte-titulo); font-weight: 700; font-size: 15px; text-transform: uppercase; letter-spacing: .04em;
  padding: 10px 14px; white-space: nowrap;
}
.gg-tabela td { padding: 10px 14px; border-top: 1px solid var(--gg-borda); vertical-align: middle; }
.gg-tabela tbody tr:nth-child(even) td { background: #FAFAFA; }
.gg-tabela tbody tr:hover td { background: var(--gg-amarelo-claro); }
.gg-tabela .gg-num { text-align: right; font-variant-numeric: tabular-nums; }

/* ---------- Badge de status ---------- */
.gg-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;
  text-transform: uppercase; letter-spacing: .05em; white-space: nowrap;
  background: #ECECEC; color: var(--gg-preto); border: 1px solid transparent;
}
.gg-badge::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
/* orçamentos/OS */
.gg-badge-rascunho { background: #ECECEC; color: #555; }
.gg-badge-aprovado { background: var(--gg-preto); color: var(--gg-amarelo); }
.gg-badge-em_execucao { background: var(--gg-amarelo); color: #000; }
.gg-badge-pronto { background: var(--gg-ok-claro); color: var(--gg-ok); }
.gg-badge-entregue { background: #fff; color: var(--gg-preto); border-color: var(--gg-borda); }
.gg-badge-recusado { background: var(--gg-erro-claro); color: var(--gg-erro); }
/* financeiro */
.gg-badge-pendente { background: var(--gg-alerta-claro); color: var(--gg-alerta); }
.gg-badge-pago { background: var(--gg-ok-claro); color: var(--gg-ok); }
.gg-badge-vencido { background: var(--gg-erro-claro); color: var(--gg-erro); }
/* genéricos */
.gg-badge-ok { background: var(--gg-ok-claro); color: var(--gg-ok); }
.gg-badge-erro { background: var(--gg-erro-claro); color: var(--gg-erro); }
.gg-badge-alerta { background: var(--gg-alerta-claro); color: var(--gg-alerta); }

/* ---------- Alertas / vazio / carregando ---------- */
.gg-alerta {
  padding: 12px 16px; border-radius: 8px; border-left: 4px solid var(--gg-amarelo);
  background: var(--gg-amarelo-claro); color: var(--gg-preto); margin-bottom: 16px;
}
.gg-alerta-erro { border-left-color: var(--gg-erro); background: var(--gg-erro-claro); color: #7a1515; }
.gg-alerta-ok { border-left-color: var(--gg-ok); background: var(--gg-ok-claro); color: #145c33; }
.gg-vazio { text-align: center; padding: 40px 16px; color: var(--gg-texto-suave); }
.gg-carregando {
  width: 28px; height: 28px; border-radius: 50%;
  border: 3px solid var(--gg-borda); border-top-color: var(--gg-amarelo);
  animation: gg-girar .8s linear infinite; margin: 24px auto;
}
@keyframes gg-girar { to { transform: rotate(360deg); } }

@media (max-width: 600px) {
  .gg-card { padding: 16px; }
  .gg-tabela { font-size: 14px; }
  .gg-tabela th, .gg-tabela td { padding: 8px 10px; }
  .gg-acoes .gg-btn { flex: 1; }
}
`;
const CHAVE_TOKEN = "gowgarage.token";
const config = {
  loginUrl: "/login",
  base: null
  // null = detectar pelo caminho (ver baseDoModulo)
};
const MODULOS = ["pecas", "servicos", "orcamentos", "financeiro"];
function configurar(opcoes = {}) {
  if (opcoes.base !== void 0) config.base = opcoes.base;
  if (opcoes.loginUrl !== void 0) config.loginUrl = opcoes.loginUrl;
}
function lerStorage() {
  try {
    return localStorage.getItem(CHAVE_TOKEN);
  } catch {
    return null;
  }
}
function base64UrlParaTexto(parte) {
  const b64 = parte.replace(/-/g, "+").replace(/_/g, "/");
  const preenchido = b64 + "=".repeat((4 - b64.length % 4) % 4);
  const binario = atob(preenchido);
  const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
function decodificar(jwt) {
  if (!jwt || typeof jwt !== "string") return null;
  const partes = jwt.split(".");
  if (partes.length !== 3) return null;
  try {
    return JSON.parse(base64UrlParaTexto(partes[1]));
  } catch {
    return null;
  }
}
function valido(claims) {
  if (!claims) return false;
  if (typeof claims.exp === "number" && claims.exp * 1e3 < Date.now() - 3e4) return false;
  return true;
}
function token() {
  const t = lerStorage();
  return valido(decodificar(t)) ? t : null;
}
function usuario() {
  const t = token();
  if (!t) return null;
  const c = decodificar(t);
  return {
    usuario: c.sub ?? "",
    nome: c.name ?? c.sub ?? "",
    role: c.role ?? "",
    grupo: c.grupo ?? "",
    expiraEm: typeof c.exp === "number" ? new Date(c.exp * 1e3) : null,
    claims: c
  };
}
function salvarToken(novo) {
  try {
    localStorage.setItem(CHAVE_TOKEN, novo);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("gowgarage:auth"));
}
function limparToken() {
  try {
    localStorage.removeItem(CHAVE_TOKEN);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("gowgarage:auth"));
}
function ehLocalhost() {
  return ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
}
function irParaLogin() {
  if (ehLocalhost() && !location.pathname.startsWith(config.loginUrl)) {
    const colado = window.prompt(
      "Gow Garage (dev local): cole um token de DEV (gerar-token-dev)\nou deixe vazio para ir à tela de login."
    );
    if (colado && valido(decodificar(colado.trim()))) {
      salvarToken(colado.trim());
      location.reload();
      return;
    }
  }
  location.href = config.loginUrl + "?volta=" + encodeURIComponent(location.href);
}
function exigirLogin() {
  const u = usuario();
  if (!u) {
    irParaLogin();
    return null;
  }
  return u;
}
function sair() {
  limparToken();
  location.href = config.loginUrl;
}
function baseDoModulo() {
  if (config.base) return config.base.endsWith("/") ? config.base : config.base + "/";
  const primeiro = location.pathname.split("/")[1];
  return MODULOS.includes(primeiro) ? `/${primeiro}/` : "/";
}
const logoNegativo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAeAAAABmCAYAAAATSkLkAAA2HElEQVR42u1dd5gdVd1+z8xt27KbhA2QQkkg1IT2hd4RREB6ERVFQED8lK742VBBkSooSBUR6VWaIE0CIiJEsoEgkgik191svWXvzO/7476zORnm7t5799bNeZ/nPpvcO3PmnDMz5z2/rjDCkGiLBX4fm56odNcMDAwMDAwGoCrdgeFgHbKN7Qwk5wCwBjlD+DcESN/aUw05GxgYGBiUGTVJwIm2GKAiAMIA0mt/kF4F1VAPoAlAAw8AgBSAHgDdCI+Ko7+LQ1cAXMDpBKy1ZG4I2cDAwMCg1KgZAh6QdlUsQ5prux4DsCWAnQHsAGAygFYScIjH9JOAVwCYD2A2oGYB+C+sWBIIAc5qwG4GnDWZRg0JGxgYGBiUEFVPwAPEazUDsg4ptgL4DIAjAOwIYDQJV7SPf6zeJw2oVVD2v4DQk1Dhl2HVrc6orwXKikGS/zEkbGBgYGBQMtQGAauI3tUmAEcBOAXAdlQzuwGEOwQsC8q2oMJJqPAcqPBdQOgpZdX3QkUAFYbE3zIkbGBgYGBQElQ1ASfm6GZcAJBdAFwAYF8AEQCObywW/wp/c/mbBcBea/SFC9iACimosECFbahIUqnoi1Dh62CPacucVQfped6QsIGBgYFB0VG1BJyY0wSIC6gQANQD+CKAbwIY7yNej3S7AXwM4H3aeZfT7qsoNY+nrXgbQE2CsuuBkAMVEVgRBRWBUlEbKvoJVPQKAI/BbnKV1Qi360+GhA0MDAwMioqqIuCMvdcFVB2FWAuAbEWp9zBN3QzNnrsQwHP8zAVUR4a5gyA2oFoBa0co+wio8P5QkVaoqKtUFLCigIraULEuqMi1AG5TVkM/7FFw19xrSNjAwMDAoGioGgLO2HrrdB+qMKCOAnA+gC18Uq8NoB3AgwD+CJEPoXxDYWhRbHoCiTnNPCW9VlOtwjZUeEeoyOmwYp9TKloPFXNhxQAVtZSKJqDCVwPqJlj1DkKtiEy4ptLTZGBgYGAwQlBxAl43vGjAj2oigG8DOJ7qZ13qBYC3AFwNYOY6zldvdQK7ZI/nTbTFgFFfA3oeo6QdAaxYVKnYkbBiF0HFNoeKObBiUCpqQYV7ocI/gArfC3EAK4bIpFsqPWVlg0iefm0lgFKleUQrNbZSjWe4Y1of+1WsPlaivwYjA3k9LaVZtASAQvLd0QAcC7AOAnARY3r1cCKbdt57AbkJKrxMhScgMnU2+dnK87qZc1If7uo1vyOs2OVQsRnKijlQMQUVsaDCS6FCZwH2G+GJNw5vsqv45awGsg1CMeasWsdWzDEOd5xl2uhE6Tw5VEcVgCSAVDneGV8f672vc/xAW0elmt9xg+pDxQlYUh+h5+nJiExt3QCSOhPAVwG0rFU5C52x1L8h7rXppb3PRLc/3w2Nv7aInUgivexSuH1/nwyr8VqlorvDiglUFFDhEBCaCbfv6/boE9utps8VPtlV9nJmuZ91ACYAmAJgcwAbAWjWkpqUGhaATwD8GkB8OHMWMD7F+PHNOL6JAMZy0S3lzXG5eVzJsc0HsABA56c6OPzxbgXg7BzulwXgvwBuBJAoAwGPo9ZqqqbRGqxvtwL4XanfGd8zsieAS7lRcJnAx6XtyuEnrf0m/LsUwHUAVlfbO25Q3SiUgA9jAoyhXqRcri9Ox92p9JKLt4QkdtHCiKgmjim7+Xjb3uAb/1SxafMLEHXzgSvJ+VtI6sM9GCcMwFKA7ajoli+r8MaL85wziy/n9QC6qunl9C08CsDWvK+HANiWRBWtUPdmAzgAQEchcxZAvKMZunYEgN0AbELP+FI+S9mQBtBBEn4FwJM0qSS9Awp9TjjuQwA8Q43RUHgbwIGleja1+xAC8Es6U+aKnwC4tIyq8c0B3A9g13ybocbuVwDcanrHDaofhUo1uwP4xrCv7vbA6bg34ay6oReS8HaYmbdCHKjoFNtuvbjBbjm+Dip6WDkmREWnQEWnBP10TIFNzgNwG4CucvQ/F/gWni0pMZ1IibAa4OSfWCVwbHUAjgZwDoAZFdxQ6Ahxc9PK9+hsAH8B8BsAr2aGkBlDgYu5kORzIeB0DscUBN99OJnjzHcc5UIzNwj5ki/4bt9UBGHEYD1EoQTsFHjeACTxfn965S+73c4nkxktjieMuABCsJo/Hw2Nu6RJxbYLD/NSlUa6zIvJoNAWRhvACQB+TOm35uFb9CdTijqhSog3G5rZxwO5kF8LYI03nlqUqHz3YRfeh/rCWyxpH0MALqHDZ76YybElUIUmJoPqR7nsemshKXE6H407K67skeSHDtW8/M2BCm9s2Rt8u8Ee89V6WE2VUBGOWGiLTpjqwB8AaKx0v4o8NgDYCcBvqW6uFYwF8EPacC8AsBg1TMJEK4BfUL1bNfA9K6cCOLcAH4BPAHwHwJJKj8egdlFWApb+BWln5XU9Tse9CUhcMuQLAKIAC1bjgRF7w+81WfW717rUW3XQFh2LC/xPqlwyLBTbArid1bFqESfyvnydTls1BZ9k+V0AB1e6T1n6BwAHAfgZTRX5oJebpX94X9TwJsmggigmAbtMjpHy7SZdiBNye55vTK/4RZ/EZ6UzHDAg3FpQkbg9+tSkPe7iBhUalyzs8lWBlgJe5pLjjTfe0P97HIDvjyTy1RbV0QCurGHy9XAUgEXcKKVqRQr2kdtJBdh9y9m/rQFcQy//vJqhvf5e74tauDcG1YliEnAPgDMBtGns6jhr7tvYbf/d2W5i7oFwutRaqXcgleS7sOqvtzf8v/eVPdqqJntpnrBovyuLs1g+2G23AU3s5gB+RA/gEQHfovr1apz/AnEanbIeqHRHcoHvPuwM4KesyV2NGAvgKuYayBdP0WHLgSFfg2Gi2BLwxwDmu52PwWo+Bsm2yB5Q0QsBtRuU0snXAhAH8CiA65WKLUB6JWCPrvR8DBfdle7AEDgdwPaV7kSJsCWAs6ohu1uRUAfgPAAvAlhVK1IwgA1o951c6Y7o0DYIEW5Cjyigmbl02Oqo9HgMRgaKbQNWzsrrkF7+k1FY+LVTYdV/nQH4/jzO/2Vs7KMAUpJejtS8AwC3vSYLHvDltqpx8dcWns0BfKHAZhIAVtE7t7+A8xWTe7SWcKgnFLjoOwBWc1GNF1kDY1EK3IDmiXwxgxL9H0o4b8OGz7P+u4xFrhr4pPOz+MkX7STfud4XNbIhMqhiFJOABYD0L7lgO2U3X8KwClsjX4uL9zO0vbyf+VoBkkRsWudwrm0wND5TAEEtBfAwgKcZz9xZYAiaC+CzAO4sUThKC4DP53lON8f1JwBzSMKpIhOwoiS7MWN+T2K2pVy9+20AxzJBRKoE8zZsBNh9h58foHT9O5zSb77+D2n6FjzpfWHI16AYKB4Buwmrf9EZJyurcV9KW44WnG5zMf8tIPcAqidTkSgEuN01KfXWGEIk4HxWjTfoBPT3IvXhPQB9xSRgbXHdlp9csYDZix4vUKLPF4uZ7epehrxcnIez3gy+Tx+UoZ95wUduO1ab3dfXv+lMhblBAU3dR8crwJCvQRFRFAKW1EdpZ+XVrtv93JehbEuTkry0kq9mdpChNwfWO+kDRBnyLQ824AKUKz6kmq7N+6IIOYpLGdO9M4BROR7bSzXpQ/qXZUp52E6SirIPuWBD3rsPqtgOPJZ23ylFaKsU2IgOkoUknPkHQ456YcjXoMgYHgFLWtzuZxPpFT/vkficNJQFQOlSbweA3zNd2+q15JtEbHotRxvVHCblEW7hhVkUhXzLhO3yOPZ5AI+Vc2zeNUjEDoAbAHwux02RzfE9lMOxZYPP7vsdAIdWuk9Z+lfHWN+DCmhmCcf2SaXHYzAykRMBezV7+15VqNtzNZQ9BpJeDmfVr7uc9jvjcLokILzoHQBXQdwXoSy+DWFAeo3UW35MyCPj1QKGWgC1Qb4RFlfIBQLgCa/wQQXHtoT2xFy1EputW6SksvCpdk9kru2qgdY/xbripxbQTILJamYONFb974JBjWFIAk60xQA3AdijYI+OQdlj4Ky8rs7teX6N2/taHFDwhRf1cbf+awCLMlJxRuoFkoZ8K4PWPLQdc700iDWy4MSoAs0FnXS4qgiUUjo5vEHHqkgOp7YyfWjFHbF85LsDVepVk87U17/jAXyvQE3frdTeAbXzLhjUGAZ9MBNtMUA1AukEYCsA0pJ8t+UMAEdmWNkz6wn9rex5mbqY8gSgqG9WgCQM8VYW+STe+EgvjVcDCOfh2NXppXesggV1IZPXjMnh2Ea+qxUnYA1jaPfdotId8eAj312ZMKO5gKaeB3C5N99V8KwYjFBkJeAM+cYyJqtoCwDZis4IB2ZY1dJq9kaV1XRYWkUmXgo39YLTflvmJ8ms44Z8K45cpCwPtZZkIEQSzgVxr3JNpaBJwb159CWcY3nBksJn972YduxqxCZ0uiqkCMQ82n1XwJCvQYkRSMBryRdeJNHuAH5OZ5B1a/ZGNrXt1gsb7ZaTErDqVwMunI47AdfYemsUJasRWwVwq6huq1stNt1cEKDa/d9K9ylL/5q4Vu1VQDNdAP6P/isGBiXHpwg4Q75h8qwFAHtwNzl5bXiRALBgjTosGhr3vUZVt2OE6hoLsAz5jgCYnb+Bh4B42p8VYPdNUruSb/GDfPpnM7775AKacTPmMzzifWHeAYNS49MSsJMAQgOJYrbV8rp65Ktgj1ahDb5Vb485ox5286dUY4Z8DQxGJDy775YFnPsAtSunFbNDvs3BlwBcWGDM+SMUNFwUJ+79U9DbzHbMcOFz9Mvp+ELGkOs18j0+W78K7U+x5zxovvKdCx2fJuCQl89AxgLqRwC2WSedpDifhDb8Yac95rSDqzD1cbVCIAn0L/0hnJVXmQ2KQc3AV0f6ogKrTc0GcClDgkrRNwDYl45ThWTieoeq5y4UT/JVlPbrmAUwHpBIJco0pX4hxsu9rjtDWjw25jvWoWah0zcnIQDj6T/Qrvl2jKFj2uIcS12OZZKbJV5/fPMeo619Aq+1irn+Vwccq5hYxn+PXPa/Xb+3AeQa45gSnFPJ0t8mlvNMB4zP5jxGOSfeNUdncYj0NDe9el+yEH+EczGR7a+mU+uKoHOhE3Am1pfmPzetYIW+zodaz+W8EG7fhfaY0w+stkLbVQu3d6zT9eSOKjTuLyo0FnATSLTFDAkbVD2KZPftYP3pj0roSLYFpdeJBZy7klnJ5hV5zsYx9ajnvHpHwOFbMs93i49MksyVfyvzlbtU+d8KYCdfPnaXZPQogFs8Iib5PwhgUwBXsPgNWBHtPG5WboKP7HxjaAXwO87vCQDe9W3IPsvc37tyDF4Y6jyO/U6fU2eInukH+8YgvA9/Zvjq8izTexzP/5iFZRYFEOw3WZb0cgA3B4xvFPvlpSa9it9/lc53/lz3KUYs/BnA3dyIBG0s9ue19yCR23T6/Ij34TYvAkPvz7oSsKqng3NoBoAva8H/ihN5aWjSra8VmFVmvYRIslFSCy+Uvrf+AxX+2Br7DbgddxoSNqglTKPdN9860i6AX7EAS1GhLYCjWShhlwKa6QdwGYC/eF8U0e67H4C9ucaexHzSfT4yiHDT0My5crjWhpjWcy/WWH9Ykx435prsOUuG6fW9G9u6iKRhUyrdyBeK1UIp8nsA/slP0Lx6SUyOIKnrkRRhkvj3tbaT7FMz78XO7P+5lEa9Nls5Bmh52EPM1rczyf5MAF2+uYqRdCfw/AOzVAlr4TxcBmAZ8737NTkbc4Okz0uz1i8/JvN+HsGkM3ouAQvA2Uza4uUZT3FsoxgrvwOAfbiBnQ/fyRoUAIlyl9Sq7cpcADcj3fm0NSrfojPrPVxIcntALhC3NwYVgTXqqEr3ycBgUPgI7ucAphbQzJOUvIpq8NT6Fqbq+JgCm/o9pUqguOQbprTmCTi7klyC4HnlX8NqTUdRElvMub+Qf0Wbx6dZ/etIAKcAeI3fn8qIFX/b+vx7/55I0mjx5tQn1R1CiQ4BkQOn8Nxmkuvl7MuhJKPXSSbHcnPUGHD913nfjiSxepu04yhZ++/1dFYSA3nrmCxVrbwTxlIrsscgcx40L8so1Z9EZ74LAfyVv+/N+6Srqo+jhmEDSu5XAziac3EGgJd57qHcjI7Wx7WWgJVXnEXtAuAAXyWj1wHchVALVGjD4T+e6xskJSL9R0PSJ8GuB+wxcHsTAyk+DQyqCT5p4UISQ774kKrXotYZ9ZHE6cMIh5pJu3QCRSJfrW/bUGJKUe3YTKIZDLOYAOQZqkVv0tqa4iPBjwE8B+BZAH8E8AOW12wahOiDcKhGsjomkGBHB/y2qVbNaz7J+AfUIsykGvx4zZv8+CwbpKXcSDxLFe13+F2IGxY/jiTxraS0vbeXA34QJ6jNqdLOZ/PYTXX+gzQPXMsx3MffD9JKn25I84Vncz6Nc/NnFiC6g6r7u3j84XQUHICFAfuvA4ijONBmTfXcQ/31GkmtyWMcBgAAEYgkBZKMQpLnIrVwZzidsDes1hwGBuszfIvZcVRD5stOvQB+XOy0nwES2qUBTkm54BMu+EuK2T8Nh3NxngXgRn53mKfizEIYfvv4Yv4N51C6skdTSedjZ1dUEe/v68dFVGkH4TOsKuVQuv1rwDFLNbt/mCQU8Umcyvdc9WqZ3vxj2JDqX9Cu+xYlzsHUsSnOyS6UPHOVHFWAc/JqSrlLyJmH8Pt9qF4GC6wEmVpW8114j20fr2sErHWuq+zxbFS03/8ByGuAILZzzeQNqCII4CYBNy5wExPhJr4rbvcYwIKq38tIwQbViu0LtPuCUlBRqzf5SGtbqgILUcf1AvgRywwCxZd+R1ONDEpC95FMt/ERnR9hLvwx2hxP4vftJDS9ky08ZgoJ5iJeNwHg3Ry73E51ayvzeXtzeRRVp0JvZvFdeyf+XUyJfWAOffP4H0qBIGFv4CPgRjqhTaF6+SLagYVe8zr2pbS7jM5dHtF9fpA88O8DuJ2ag8/RjFIfMJ6sCBiPt6GcTE/uHXjPPAeybHOxAMCL/PcWeiw8CXjA8Ws6bQOeuiOdqYyj+kpbznUkwwUkDrg9gNvjiPTtC4mfhdQiC5KAqtu1CNcwMBg+NBJp4YK1VQHNvExP1TRKk8yileS7fYHn38hFHCXq354AdiTBPcOFeybX2mMHSZt6EY9/muplT0X2OIlQX4CPYZuvkAS/wO8f0+zBQ2EB71Mfha5zqar9Mcnxb9xI+aWuFv5dExS2pf1bNCm+ISBf+z58Vl4hOX2TY3zBJ0mGOG8hHvtvqq1X0zkwW8azJJ9h716fSnVxOB+fBG08KS+0iuOJaCr6Ls/bO8tcQJuLugAJOOJtCnbWVDoWjcqZnaI4MCgEyoHb54jbC3F7AbdXwe07FVb4YLgJ9MTfRGJOIaGLBgbFQ4Dd94gCmllEp6gVJepbjGrnQmsPP1XizYFHslGSpuIm5n3+vg+l9yBsx/CcAyklddPL9/IAJ6gYJcoJJIFu2iov8OJVc+zrA5on8dm0VU7n5uHHVNX7JS+v/SYvnlfXTvg0FZ50GpSDPUqb7gSOJUGb6dleuA6haw7e53xanN8I5ztIOvQid74L4CXtuT4jn0QtPoc/j3Dj9HL25qKRHs+D2aO9uUhy0zNwE1hO0A1zcN5TqehIsRgAYtO7c+2zgQYVGrMcKvQE3D4X0ge4fQI33gI38R1xezZrCE8CrNFGFW1QLTimQLtviqEfb3hfFFm1C3qnnlFgU3O5GLcXeH4ufZxCGykonT1NNeyF/G7DQRzaHqYz0w/pWHY4yWhZwLFP0lP4Af4/QZX/MuSHBDObzSK5eB7UvyZpBdmT5/LvRDpCDcyB715N1KTTeUzQoT8Qf6Nd3HM2cwD8icSq43BNZXs+5/MZzi+0DUsQbNptz6NqvgHAJVQh53NfvXvrXfMT2t3nUppu1c0L3lxo54+lUx7oQDdwn7gTUMjUHcR4TTwnAatEDeWMr0LYaavp0N/C7X0Fbp8lbp+I2+eIJLaDJM+H2xMDBLBzLWlrYFAybEcSHVXAuXdr3p6lkC6PIkHlU9nLQwcXXo88SpXn+VDG5Dokt4jmfORJgEdm8S5+lNLuZVSTv0pJKwiLqI69jGTQyvHlm5/boir6Us1b/XkSMLJswl7g9cN0ZNsh4JgmakK2o/T+KMevt7eCKuhf0ObrkaNu19ft6XHOozenSbY9KQeNyByS8BLO0WBObRKQjKOJm6iJ/P0Ffj+TmwuLm4OgkKc6ztMM/v9xT3UPnyjewBdPj/1dCAiwugsGBUPZLSetEqfzF+L2LYAbtyAJwE24kORREOdISBqwYkYKNqgkWkgAWxdw7j/pyFO0kB4fdmJoTi61k/1wqHZ+0vuimP3TpJxGLdxmJtXJB/CzHyVbhyreoIXagubAo38C4H35LiVIoaR4SoHDeJqk/wFVz6sHOfY9AL8lP+zAUJ1vM3RoR6qE/8hkGl7bQQ55Fu26i6g+T9F+fo52zB68Rpqbr/20OT1Ec/I6OofNx4vUgAxFZg3UYnyWxH4qgHv4F5TcH+e/P6L3cz8dyv7IMKTd2e8jGWt+Psf7V32TCp+7dYx6eZ2AM3FHY2KVLqNa67DsMae1OatvuRZwfg5xoqzqWAeRMwF5Fen2pVBRJNpMMQuDssLzCj0/h1jVIKxiyMmCEvVvPBfoQgpAgF7Iv/H+U8IKRzO0+NWH/RmmqPo+k+M4VnM0yqdDKuCcO3nf9qIj10ySZLbjEfCdS0n01iz30X/+DcwkdQ43bNeT2BxKix6vPM/nqmOQtrz5OpobmG9QwnyVYXB1dGR7QHNk8vAQSXkGPy8PMeZ7KcX+lBJ80DHjOafee6E7zc3ieHQfh9upIr+Aqu0raZPv56bA09i8RtPCcmjPoS4BW74OyQivDVtWWHU7ARJ/BJJ6DNJvQdKApB3A2RZwj8lMd7WUqjVYj+By8Tu3ALuvw8w/64SjFAlCgeCyIcJ3BsOblJx6i9y3IBzI+XhPU1Hq11xMabCbEv0ESn3t/CSHaF8oEPX6HK1WctFfTFuj52TkFWno0p1++O9utqXbFnuozvbnpG6nRJz2HXsJgLMA/J3XaGD+iH56Kv8EwFf8qRd5bC/7IFqfruaxUeZy3pYSdTed5xYH3MMXaFZwtWekl/0bGJ92jpca9bcB8xLXCkJ0s41u2mvfpkf1CYxB1pEgoZ9Gs8AaenyP5vU+pAbmi9rGaAC6BNyv5SL12J+6csPDw4U16jBAJAXIzYC7FyCb8gbZmZ2fPARYKwHX5Ik2KBdcOpZc7suLmyse1Zxoik1wNu12Xynw/CW0vX1S9Fn7NBSLFjxMAvgoYD6E83wn572DxPZ5jnXhENfopVNWg89LGIxB/YxmG/UiWE7id7pz1h3cCPR5dt9BSuy9QGJzvDFpSHAsj9F5dwLHsYqq7KAkJ/0k7l+QqHSJ4w2qfOt53HLee9vfllZycR43j/Uci+Lz+LB/o6Kdk6DG5nafJHsXw7/8Dk8pHtfh74M2Tymq4p9hKNckcms7pfeFQefCR8Bx347ApnEfKFHtyvUPaQD2fwB5mCoL8OHeinaDJzPvi9nwGJQFoylhblPAuXOZ0KIbpZEuD2cqwUIqKCUogb3ifVFi6VcCCCoIq/jRMTeH88B1IlvFJk/q9CPou+WDVBvyY82AGZIIKMO3Rk9q4ofveKEXcBDcgPEN5bHuUMLUsZSfwdATkKVtRS7hc/7nyFd/uYsS8lu5nk8CFmReJLVac+lWADaHuApWgwxtuzYYEioESBoAnqBKYmM+eDE6FjwFZQuPMTAoNaYW6HTVRaeifxdwbq4opLqRh9vo/AKUmHxzaXu41y9V/z3iCIpdHeqa+fap2GMopL1SzeNw2l1rAxbp4+7Ea00AbA2lWjCQL9pgWHA9jYg7n7tGb/5d2oWqJhZJjNZjfUCh6e1+o3mCllq6zBcvUKpPVWHfqhGK0S9jaYYwE1ZGZF5ApwtQllAs92KgXACbAWqrTJ7oSD4ZvAyywgJgpVlhyhN1hd53m1S6dyVEJCDJeblhFpfh4zl6JbuoPoKbR7tvUTNxjURoG+zxtF/OpFmsqm7oSEeGgK2Bsopva8Zs4Y7o4EymLJOOsiiQAb+A92iL8Oa6gaW+SrHRyce9eqjKK/kNd91sMKVQo+TjPh4aJBdvuZHPhkSqZPf7MRMsrEb1kW8XnWv+5X1RZf2rVuzHvNOTaDM3oRhlhJYJSwDIByQGTzWVKSQs6U0Ahd6Xq2Xtqk1kPJsHtH7L6FnnrRIh7kYLTPYzKOJ5HLthiXbBW5aIgPtzCOHw0FRgdZ+iQduQjPFy6eaAeBV45nmOTbMq3I8geOElD3tflJt89fSDAWkZA38v5JNPe4P1lbC1og8PUArOe5xB182lT4WMYTjjrkastQG5vQBUL12pHaandDPBxdYXgBBCG46rdH9HCMQThTt9geOZFHXFXzw68pCgpnokNdyH2fei7z2sxrIjmUN2Gw8tGbNKVdi4t8mDgNdwo1FJ/K7EVYSGg0dZIanSanFb17BkecZCAdoPS0uxmO1jZWlXUVM5gQkh6vXjgkhbQyNNCucyuUY6W98Dzo1xs+4VhAjqn5fI4lP997UVZsTNBGrK7KBjfedY3MRu7A+hq4J3O2eEQMksMQuApQDIc4A6FVBTMw+0paDUFwH1IqDernSHRwYUAiQ3Le666AvIcl4rFwl0G5Z6e72I15+mJSMvNhI5hB14iLG26HPgi1rOxdpXWeWzedzoRQH5acuJvzGGtRodm2ZTLV4NYRpHMSHDHYyP9T9jEeZd/h8Af+GmQfhuDGZ/VSwN+IT2DIUYo3sCHTjHkEAXM4vUw15t4ABC2pwlDD9D0rYAnMzwmXsZkyte333nbwzgRMbsbsoxrQHQxo3QC1raxE1YyH4UNRTP+9pqZhzvUdSQ1WtFDh6hMNgXMIZdmQRkF56zhglB7vI0NOV+twvF2l1YKAY6Wy2CpO+Dsn6Yue+WC6iNoazvAOoct/vZ1VZTodXADDRYATGOpVpkF1HazoWAWwB8jVmE0oU8yAE75fP44pYCLoPdc8WxXCD/izK+qL452Z+5gnPFByXvYHYso211SRHaKjZW0ulqIBa0wovuFMYveyX9XsGnSz3uxU2gnm95Ug7lH1/Q/t3CDF9fDyicsRWzcp3G7FK3+Db6n2NmpmkB19idxHwV00smfc/tXmxz94Bzd+G59zNEbTH79jkS7aO+47dkW4cHrIPTmZbyASbu0DfY+zMByGa+c2bwnLOYmKQmEOAEIoCyHwTsQ6Gs3QGVhrIcwN4XsM6xmg79WaU7PUIQowrSe8LFS2pQAn+bJcwItGGOx3+Ru+Fb4COPwRa4gJ12A4Dvsb1S4h1qFHJxUtiaCefP9ZIMeP0u9uKdRRU2jZmAWnJsppvSRSWQpgRTroQW+aCfUvlfqqhvngPTJKp0Tw5ItOH4jvX+LSTKh6mx0gejtOQOMY7bK1rwEQnn35RGd6ZkO4nS8f2aV/gBjJGewGu9SskxQa3XwazNexmveaW2GO1MM8RUPhevs8DBakq6hzB15Nc4njN96Yz18U5k3mkvfeRslj9czn4fzOt8hVrBM/mu1jHf9WbUeNzByJ2tARzP33sq/RDkgwECjk1PINHG+2s1rQJwLZR1E2CNgbIFsBWU9dXkv7eYFd16nvGUGz5a+NGLXzDFXNEF4U5KtLvmeHw9X75JTNk2kCM2R/tKPXfE3+KutNThR+9wx71Zjsd/mXN/LRe23jzGVihaWf/0YpZpyxX/8RJeVIBg7ueCjQpdfzDc5W0Qq7BvoBR3A0kkF+2BorPd1SSkbDgawOn89/NUXb+r/W6zqtAZLCvoke9YOtFN4HrwA0qSvdp5+7HP2/E5fZ0kXcfjp5Ksf87jOrXr/oqmgCNo4snGEYqb3/15zG3MpazP0Rbc+B3HTcSbnJexzBENVha6SLvOPdSyvYoawqcXRhUGlAU4y19BaNJtUPbFCiGViRO2m6BiF0t89mJVt0NBF1zvEd4cSC8ByUIn4NRAztDSZMJ6niqraI7Hj6Lq8SQ+1LOpjszmUR2hM8ZkqoN2yUPKKwiafWoBX8hTczzVYgWZ/Uje77CNniKrHyzOwRack20LCIN6dojycKXCbNor+1B9BPcq+1aq8ofDhZdL/yCqe7+Zh416sOcvxs1jlJLv+QEJ/h3Oz2u+tg7UyiDeoFeI0s57iXVv7yfZncK2duZYwN+uCHAKXEpt181BRQc0TCapgmr1S/zpLhnPfT6P3Ylj/j2ldm/9mUpb+pv8f5uuKarCZyIQnyZgtxuwGoDQZgJl/U6p8E4ZdXTIAWwXwFQ3MXs72xBw3ki0xYD0Yq7LsgtfKK8ARvvaPKkleXheY4zk7nmet4WWntQdYmdbSN7eYsDhwnBCHp7FoG1qvxI6iA0XS7PUUi01OijxzC9CW8XGAtp9FxehrVJhJTcwBwP4EqW7H+SwuYvSwWk3zWtYkaAep8OUZ7v9s4/oplKq1DMZWlxTnqVUHOIzdZ93UkBu579S8j2Mm8ZRJOBR3Izd7ZFvwLk9Q5AvqBmYwHXkHp18fQ5fCwE8SAKeQtv231gZaVuqnR/h+3Ef17ZKh+rljXUI2KvAk2hbBkQmQ6n6Tih1JVR4KyC0GZRN3ajKVYoyWAfexlhG0aHBg5XZ9cnSYpOv9lC3U+U0YxhEaQ0jfWGp8Qq9Jk8oQlvVgnsqYP8VOuA87X1R5BKDw0EfHXzeKEHfiok4C1Wk6GR0LjcMtw0yB0LTzfcDfvsva92O0uLY/Y6He+oqeQ1Pk1Q34v+Xe9WR9LnT1okknf4Oo2d1s+Y70hFUXWqQakpB2Ji806MXX/Da8JHwB9xc1w0UBsp4jo+jfX0iJeVT+O5fR21WzXhBZ11M3ZVzgXArYI16Fyp2HaxYHFbMglWXKSpgkD/UgBPyrrSzeNKkZJwhVF+JM8E96POmrHloL1mCdutFle5TkfA2bXj+mqZDYbhJO54kAed73VzQPczzb6ziWGQdilLv+QyLiVJlPtTm0KG9fxYlun9Rkp6jlYv1HET8EQ2LaWbyPnrVIdHOC3uC1yAkGdH6o1/TzubPkUcyjLTW1lCCXJhz6WrnraAD2pf5rHbQcewr1ILNKPG9LSqyErDVHKPAZgFQjyoVfVCpOqVUTFU+pW8tQ6J012/QROJ27nB1ki4atIVqDXfmHw+vxYLwYRk8FN/S7ZY1jCUAvkt1a75EsyigXmyu+JCq0jUFXDcXvD+MVIdP0faYLlHfig2b83kupcbR9H7PVvpRcYNyNr2VD+LnAJJLOz9eOcPdfCnzXqJfw5GUuh/Wfktr5RIn6RWwApJcNFPtCz5L7ZrUOxbADoOcmws+5ma5TncKzdKWp4rv8tXUjXN8J3KsD/G52or29kqZwvJGIAHHpicQm56A9L4MIARlN6dgxa6His6CFbONBDwcqIP5UnkLkZWxbch7gADumgFTQInwJj0ny5mwfhE9jktCjL7F+Pf0qswn/WY1YRkX7RcLPH9hLikFA9DL8Kw5BZybK17PsW6uH+/TWacdtUG+Ol6jt24HU80OFg8v3Px08Xjv4zlwLWfYEGhfPlY71yGxJSgtN/rafZkb4FF8vgayR/lI71RNinye7b3J5zJMghuf5dypXFs2GGSMbZr6/Gt6PLKvrX3oAAoA/+RmRnHcnko8wfm4QPNX2FrPBlbtGNSeF5uegPS9CmWPBaz6xVCRX0JFVkHZ1WoHrFqkF38LjJf7Nl8O0Xa99wMqVUr1s2/ReoyxdfMKbzFndHDxfK2U9mNtfA7tRBfVYFWc95hAYTg5jR3GWOY79lt0h69ikpzW1kf0Q8gH3vMzlHNPNeNhhgANlbNckbzG0s6pf+q4ab+dRNzITe3/0qmpjt9tT03BF9hmP9+71wH8id8dw/s9g0TcSEenH1GDFKbq+24eP1dz3NqX8bf78NwY+3wkQ8OuoSkoW0L7ZXw+HUqsdzITViu1ghsxb8CtWsjUb7h5P5YmCC9UKkqV+NZaQpIOL2PbiMEdAFKLzkFq3t4qteD089OdT62RT6NDRHappTycxQLtHpaIPBAwL++LyLj422hIzGm+KTGneVliTvMSfpYn5jT/JjGnOZKY04zEnFElr7vss9XsICIPiUhcSoP/iMgJvNY0EVmZ43lvi0hLIc+Sb3z7ishzIpIq0fiKhU4RuV1Epg4nqbxv7N8Skb4cr/+EiLSWMpm91q/RIvJgjv2Ki8gFIqKqPdE++3ch+/2JiGzuux8REblKRFwec482ri/z+7SIzBeR93yf93mM19ZZfGaE53wgIi+JyN9EZKk2fx+KyKHaeVNEZKb2+yoR+SfP+1j7fr6IHOTr/0Z8Tjx0iMibIvKiiMzWnrVuEbmIY9ue1xAR+ZrWVr2I3CgiDn/rE5E5IvKqiMwVkSS/7+H9t3jet0Wkn78tEpFnReRpEVnC7/pF5Ixqf1byRqIthtSSi5Fa9L9Izj94lNM3+08BL4sh4GACnut0PjU50db408Sc5sUa+S5LzGl+MzGnebsM+ZY0ZDaov/rLcIyIPJ4HQQ4Gly/zr0Rka+06ZSHggPE1i8iXROQZEVldhPEVC46ILBSR34vIASISLkZFF62NkIicSTLIhj4R+Z2ITChHNRntGhuKyM1cYLNhoYico89LNYN9vIh9X+ARsG/czSJyH4/xE/BQOE9rxxKR40TkH1k2l6tE5A8iMj2gWtDmInKHiLQHnNfL92T3LJWGNhKRq30k7yFBIj9ORGztnffeudN8bTWKyCUi8lFAW2mS+pf4HHvnxETkfN9mQR/zT0SkrhaeFw8565kSbTGo5uMRHn8NVGjcj6mq0LGGKdDerjEbzbDBm21RTXPiOr+lV37SP//Al6R/wcF0H/dUzwmGHNzrlbSNTStfFrWABzRKB5E9GOC+JVVfDfwt201N0X64gmEDr9MGOc8XcjGNjiKD2Yc8zKIDyppCn6WA8dUxfnBPJgnZguNr9FdrKSKU5oHqVW1aQk/Xf/Az35/6bLjvj2/s2zNkY3/a7iyq9d6hyvl5LXl+Se2rvn5FuF6cSKefFqpYlzKk7L5aSqzAsU3j+9PF8J/ugGIG41mI42OGBwmfxf0HaV7xvfKr4Vv5PO/A9ypJNf8bzI6VTRUbZmzvniyoYFM1/CbPHfBWD+i/RfXvnux3lCrxWXye27VjRzMzVoz3NChn+1Sqs7fmO9rJ+/7qIBnEtqIfzVSqoBdzLt/y3qVqf170G5sTEm0xRKcN+LUYAtaQjYAlPjuVXv6zbrfnxX5g4Cn23OpvBuQKQPUDAkiq1M5Xg/XdD0VHhiaNgIMISjQC7uLfbFvPshJwDuNroN2okeMrVbFrb44SXNi6szmIFfO9CRh3ExdEm33oKDbxF9gvr6xcE/uzxp81qhbWk2wSV0CyimEhgBBzOqeQPujzXsz+59tevufUwvPiIWd35tj0BGpEqq883LjrrHkg7qy8ukdSn7hQA17xnkR0XyZoXGXSuVWIfJH9JROSaW+R282riRKPr6caEreXarEIWLS6s8XhlnPBCuiXy9CaVYMdX+0Yqp8lcmobkviLcd5wzx3s2MHWBn97Q51TK8+KDhNPNAwEOEyJpOYjveKqTrfz4QQkBY18LXok/oH5YXsAF5D+ipGvHyV+gMN5PG/OMOJFKzW+qkS1jrla+1VrKHQehzP/pdpMVOL6lYYh4AKRaIsBKuNpn3x/U9ijjo6oyCa20/lou8TbkpkEJgNaW5sJ9W8E5A5AJTJq5/7hdKEmoO1Wx+ZYjxhU2dZcXlcDAwODfGAIuABkyFfLouZ0TnA67vpWxrHBTa6VeoVJSa23AFwFFXkFkqJrZMY/olqk3zJg6zwIuNsQsIGBwUiHIeA8kGiLAb0JjXxdBVgHsnbmjhnGtUiwDmC32PaoI5YD1kWS+u/7bh+T2EhyvSBeTfqNaOXMcsHyERdMb2BgYOCDIeAckZF664DGmOfoOwawzmTqttFrPUoFEBeqblooNO7/mq2mz66GCq8GgOS7zRV1uConfI4S+w0RZuHHPBS3Lq+BgYFB1cEQ8BAYcLRSMfoFCQA1gzVJ96K3LsnXBVQUdsuJMXvchY0qMtmr5qEAIDYt15rctYsAD8WpAH6m554dAv0VKMFnYGBgUHYYAh4EA1Kv1QC43cjEjqovA/gGk6o7ayU1sVRkM2W3Xtxgt5xQBxWruXzZRc4eU0+184+Y2CNXLPYIeCR5OxoYGBj4YQg4AIm2GOB4tl4XcLsAqG0AXMgsNmEtiQETa1gvhCbesrlVv8eele5/ETCW2WbyTU4RZlKFrZi0fQ8mvMgHr/pKjxkYGBiMSBgCDoKKAfaAl3MEUMewhNcUX4yqzdqrt6nI5n+w6ve4iSnaahkTAdzG9HD5iqDWMNM6xgE84M/QZGBgYDASYQiYWGvrjWa0yhnq2YTEeyzzlOpSL5g39aro9mte43c1p3YOwMEADq3Qtf/CuqUGBgYGIx7FJmAXxbcllhXppd+Ds/omC1CHUOU8DV61hMwQFUQ6Afce6e/7bWj891fB6QTsZhkhnru5OksVG8sBXMW6n8b+a2BgMOJRTAK2AGzGROq1KwnaLWFAHQvgKySjteFFEKXCm3So+hm3hsZf86yyx7QwBMkbf1Olu18EVGITkQRwOYC/VXrwBgYGBuVCMQm4EcCtTKBQi+KLuL0zU27XUwlARiGTS5Lk6wCqXtmjv1hnb3Beg4pseiGTb/jHWb6iviMH/ZR8b/G+MNKvgYHB+oBiS8C5lJqrPrjd4rTf3eesuqFP0ktizGY1kNFKRbew7XHfbbSbj6mDiqoRIulWA9YA+AWA673MV4Z8DQwM1hes905YknivP73il91u11PJTPphT3vuAgjBaj4qFhp3SaOKbVOqerHVhnIwoNCB7TIAf/Y2O4Z8DQwM1iesvwQsSddZ80jcWXllryTnO5kCCiRfcaDC4y279bwGe/Qp9bAaa9emnT9KWSM3ziQb9zDcaIX3gyFfAwOD9Q2FEnBNE5KkPk47K6/tcdbcn4AkRKvZq6Bs22o8KGKPu6TRqp9hD+9KAOe4ltjlRQCvAdhtGP0WVjOKA2gH8DGAtwD8FcA/+d0ADPkaGBisj8hr5dPCiw5hrGg+HrMCcWw3/q/94HZNhLgCOALpV7AallkNe78MFU6XkKxcSCrsdD6yr7PqpkkSf6c/42c1cDkbkA4V2+7F8CZ396jIlGJoBxTDa24C0F3tRKPd3/EAdmBSjUK8oh0AvQA6AKwi4cY/NTlVPh8GBgYGpUShBJw/pB9u35twVt9yEoArIKkI3LiIxBXceDfc3p9Hps76g9vzEqzGA4s2QEkvg7PyeqSXXdGqQg3nAOqLUKpJE+K9YgltAK62Gj/zogpt4IQm3lz8ya5ywilX/Ha1z4OBgYFBOVA+AgbQv+hMQFIxSP8VkP4viJtw4cYB6VNw4z0iievgxu8AJBnZ4jWo8MSCrzV/ssLEJ8dCUquhws37MGxohjcU/rWY+OERQG4A1EKoKKLbLQfcPsCqL+5kG+IxMDAwMCDKxgiJthislpMzxCbOBCD9G3GTe0LiDtw44MaVSDwFST4E6b8ekl4IcYCJjwAfHwDYsUHr6A4UUAiN1lI1YzTr9Z7BECk9x7DNurO/AuRPgEpBRQBJrjc1ew0MDAwMKoeyimSJ2SFYTYdBlAW4qW0gqeshiR0yJJwQcRMWJKkg6feA9O0Q58+ArFkrsAqQ7gLs2NpGJQlYzSRdbzhSB6i9AZzFijyWT+rtz4S/yDWA+mBtYxYgcUO+BgYGBgYlR3kJuC0GFZ2KSCqBVP1kwO3bHpK8ApL4H3GTrid9QvptwElCnHcAeQLAKyxRNwgzShhQG9N790hWJWoMkHqX0Cnq3oyjkABQiE3rrOBtMDAwMDBY31B2AgYAVb8XIInM5d3ezSCpH4ikDoWkQpCUC+kHxFGA66WDXA7gAwDvMaSlnZmTQlQzTwKwNYBt6cEboUisS70ua81eCVhvD/wsyQwBG6nXwMDAwKCMqIhXUKItBqv5ZEjfTMBqhLjxJkj6q5D+0yGp8ZB+F3B0jy/lS1GVhie6ZqRam/92dQOwdt4KAHcBuCMTGsNTJQkAhnwNDAwMDMqOirnlJtpigJsAoltluNRuAvqX7gBJnw5JHww4Y9YtA5gXvADfTgAvZYhX3gKUAAJs/HdgyS6GeA0MDAwMKoaKx8Uk2mJAeBIg6YxE6sbDAHYC3KMA7Ef1ckyTcINioZT2SQJYTHXz48y8lBr4WTL5IAz5GhgYGBhUEhUnYAzYhgWwRmU4VlzG4ca8jEz/A2AbABNYozdKtbNDW3AngKUA/g3gbQD/ApxFgC0Dw5QM4RriNTAwMDCoBlQFAXvwnLRgNQLS7+umGwVUE4BRABrogOXlG+7KfFRinZAlWIZ4DQwMDAyqElVFwH4k2mJA/clA/NE8zrKpZhZDugYGBgYGBgYGBgYGBgZr8f/BRBRKGOcVwgAAAABJRU5ErkJggg==";
const simboloNegativo = "data:image/png;base64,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";
const ICONES = {
  inicio: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-6h4v6"/>',
  pecas: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  servicos: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.2-5.2l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  orcamentos: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h6M9.5 15.5h6M9.5 8.5h2"/>',
  financeiro: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
  sair: '<path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h10"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>'
};
const ITENS_MENU = [
  { id: "inicio", nome: "Início", href: "/" },
  { id: "pecas", nome: "Peças", href: "/pecas/" },
  { id: "servicos", nome: "Serviços", href: "/servicos/" },
  { id: "orcamentos", nome: "Orçamentos", href: "/orcamentos/" },
  { id: "financeiro", nome: "Financeiro", href: "/financeiro/" }
];
const icone = (nome) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;
const escapar = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const NOMES_EQUIPE = { pecas: "Peças", servicos: "Serviços", orcamentos: "Orçamentos", financeiro: "Financeiro" };
function rotuloRole(u) {
  if (!u) return "";
  if (u.role === "admin") return "Administrador";
  if (u.role === "grupo") return u.grupo ? `Equipe · ${NOMES_EQUIPE[u.grupo] ?? u.grupo}` : "Equipe";
  if (u.role === "convidado") return "Visitante";
  return u.role;
}
function iniciais(nome) {
  const p = String(nome || "?").trim().split(/\s+/);
  return ((p[0]?.[0] || "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase() || "?";
}
const CSS = (
  /* css */
  `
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
);
class GowGarageShell extends HTMLElement {
  static get observedAttributes() {
    return ["modulo", "titulo", "publico"];
  }
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._aoMudarAuth = () => this.render();
    this._aoTeclar = (e) => {
      if (e.key === "Escape") this.removeAttribute("menu-aberto");
    };
  }
  connectedCallback() {
    if (!this.hasAttribute("publico")) exigirLogin();
    window.addEventListener("gowgarage:auth", this._aoMudarAuth);
    window.addEventListener("storage", this._aoMudarAuth);
    document.addEventListener("keydown", this._aoTeclar);
    this.render();
  }
  disconnectedCallback() {
    window.removeEventListener("gowgarage:auth", this._aoMudarAuth);
    window.removeEventListener("storage", this._aoMudarAuth);
    document.removeEventListener("keydown", this._aoTeclar);
  }
  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }
  render() {
    const ativo = this.getAttribute("modulo") || "inicio";
    const titulo = this.getAttribute("titulo");
    const u = usuario();
    const itens = ITENS_MENU.map(
      (i) => `<a href="${i.href}" part="item${i.id === ativo ? " item-ativo" : ""}" ${i.id === ativo ? 'aria-current="page"' : ""}>${icone(i.id)}<span>${i.nome}</span></a>`
    ).join("");
    this.shadowRoot.innerHTML = `
      <style>${CSS}</style>
      <header part="cabecalho">
        <button class="btn-menu" type="button" aria-label="Abrir menu" aria-expanded="${this.hasAttribute("menu-aberto")}">${icone(this.hasAttribute("menu-aberto") ? "fechar" : "menu")}</button>
        <a class="marca" href="/" aria-label="Gow Garage — início">
          <img class="logo" src="${logoNegativo}" alt="GOW — Aprimorando Negócios" />
          <img class="simbolo" src="${simboloNegativo}" alt="GOW" />
          <span class="separador"></span>
          <span class="produto">Gow <span>Garage</span></span>
        </a>
        ${titulo ? `<span class="titulo">· ${escapar(titulo)}</span>` : ""}
        <span class="espaco"></span>
        ${u ? `<div class="usuario" part="usuario">
                 <span class="avatar" aria-hidden="true">${escapar(iniciais(u.nome))}</span>
                 <span class="quem"><strong>${escapar(u.nome)}</strong><small>${escapar(rotuloRole(u))}</small></span>
               </div>
               <button class="btn-sair" type="button" title="Sair">${icone("sair")}<span class="texto">Sair</span></button>` : ""}
      </header>
      <div class="corpo">
        <nav part="menu" aria-label="Módulos do Gow Garage">
          <div class="rotulo">Oficina</div>
          ${itens}
          <div class="rodape"><img src="${simboloNegativo}" alt="" />Gow Garage</div>
        </nav>
        <div class="fundo-menu"></div>
        <main part="conteudo"><slot></slot></main>
      </div>`;
    this.shadowRoot.querySelector(".btn-menu").addEventListener("click", () => {
      this.toggleAttribute("menu-aberto");
      this.render();
    });
    this.shadowRoot.querySelector(".fundo-menu").addEventListener("click", () => {
      this.removeAttribute("menu-aberto");
      this.render();
    });
    this.shadowRoot.querySelector(".btn-sair")?.addEventListener("click", () => sair());
  }
}
if (!customElements.get("gow-garage-shell")) {
  customElements.define("gow-garage-shell", GowGarageShell);
}
class ErroApi extends Error {
  constructor(status, mensagem, dados) {
    super(mensagem);
    this.name = "ErroApi";
    this.status = status;
    this.dados = dados;
  }
}
function montarUrl(path, modulo) {
  if (/^https?:\/\//i.test(path)) return path;
  const base = modulo ? `/${modulo}/` : baseDoModulo();
  return base + String(path).replace(/^\/+/, "");
}
async function api(path, opts = {}) {
  const { modulo, resposta = "auto", semAuth = false, body, headers, ...resto } = opts;
  const h = new Headers(headers || {});
  if (!h.has("Accept")) h.set("Accept", "application/json");
  let corpo = body;
  const ehObjeto = body !== void 0 && body !== null && typeof body === "object" && !(body instanceof FormData) && !(body instanceof Blob) && !(body instanceof URLSearchParams) && !(body instanceof ArrayBuffer);
  if (ehObjeto) {
    corpo = JSON.stringify(body);
    if (!h.has("Content-Type")) h.set("Content-Type", "application/json");
  }
  if (!semAuth) {
    const t = token();
    if (t) h.set("Authorization", `Bearer ${t}`);
  }
  const r = await fetch(montarUrl(path, modulo), { ...resto, headers: h, body: corpo });
  if (r.status === 401 && !semAuth) {
    limparToken();
    irParaLogin();
    throw new ErroApi(401, "Sessão expirada — faça login novamente.", null);
  }
  if (resposta === "bruta") return r;
  const tipo = r.headers.get("Content-Type") || "";
  let dados = null;
  if (r.status !== 204 && r.status !== 205) {
    const texto = await r.text();
    if (texto && (resposta === "json" || resposta === "auto" && tipo.includes("json"))) {
      try {
        dados = JSON.parse(texto);
      } catch {
        dados = texto;
      }
    } else {
      dados = texto || null;
    }
  }
  if (!r.ok) {
    const msg = dados && typeof dados === "object" && (dados.erro || dados.title || dados.message) || typeof dados === "string" && dados || `HTTP ${r.status}`;
    throw new ErroApi(r.status, msg, dados);
  }
  return dados;
}
function injetarEstilo() {
  if (typeof document === "undefined" || document.getElementById("gow-garage-ui-estilo")) return;
  const fontes = document.createElement("link");
  fontes.rel = "stylesheet";
  fontes.href = "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap";
  const css = document.createElement("style");
  css.id = "gow-garage-ui-estilo";
  css.textContent = estilo;
  document.head.prepend(fontes, css);
}
injetarEstilo();
export {
  CHAVE_TOKEN,
  ErroApi,
  GowGarageShell,
  ITENS_MENU,
  MODULOS,
  api,
  baseDoModulo,
  configurar,
  decodificar,
  exigirLogin,
  irParaLogin,
  sair,
  salvarToken,
  token,
  usuario
};
//# sourceMappingURL=gow-garage-ui.js.map
