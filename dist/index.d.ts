// Tipos da gow-garage-ui

/** Chave do token no localStorage: "gowgarage.token". */
export declare const CHAVE_TOKEN: 'gowgarage.token'

/** Módulos conhecidos (primeiro segmento do caminho público). */
export declare const MODULOS: readonly ['pecas', 'servicos', 'orcamentos', 'financeiro']

export type Modulo = 'pecas' | 'servicos' | 'orcamentos' | 'financeiro'
export type Role = 'admin' | 'grupo' | 'convidado'

/** Claims do JWT emitido pelo portal (contrato §5). */
export interface ClaimsGowGarage {
  sub: string
  name: string
  role: Role
  grupo?: Modulo | ''
  iss: string
  aud: string | string[]
  exp: number
  iat?: number
  nbf?: number
  [outra: string]: unknown
}

export interface Usuario {
  /** login (claim sub) */
  usuario: string
  nome: string
  role: Role | string
  /** módulo do grupo ou "" */
  grupo: string
  expiraEm: Date | null
  claims: ClaimsGowGarage
}

export interface OpcoesApi extends Omit<RequestInit, 'body'> {
  /** Objeto => JSON. FormData/Blob/string vão como estão. */
  body?: unknown
  /** Chama outro módulo: base vira "/<modulo>/". */
  modulo?: Modulo | string
  /** "auto" (padrão: JSON se Content-Type for JSON), "json", "texto" ou "bruta" (Response). */
  resposta?: 'auto' | 'json' | 'texto' | 'bruta'
  /** Não envia Authorization nem redireciona em 401. */
  semAuth?: boolean
}

/**
 * fetch relativo ao módulo com Authorization: Bearer <token>.
 * Lança ErroApi em resposta não-2xx; em 401 limpa o token e vai ao login.
 */
export declare function api<T = any>(path: string, opts?: OpcoesApi & { resposta?: 'auto' | 'json' | 'texto' }): Promise<T>
export declare function api(path: string, opts: OpcoesApi & { resposta: 'bruta' }): Promise<Response>

export declare class ErroApi extends Error {
  readonly status: number
  readonly dados: unknown
  constructor(status: number, mensagem: string, dados: unknown)
}

/** Usuário logado (decodificado do token, sem validar assinatura) ou null. */
export declare function usuario(): Usuario | null
/** Token válido (não expirado) ou null. */
export declare function token(): string | null
/** Apaga o token e vai para /login. */
export declare function sair(): void
/** Exige token válido; senão redireciona ao login e retorna null. */
export declare function exigirLogin(): Usuario | null
/** Redireciona para /login?volta=<url atual> (em localhost oferece colar token de dev). */
export declare function irParaLogin(): void
/** Grava o token no localStorage (tela de login / dev). */
export declare function salvarToken(token: string): void
/** Decodifica o payload de um JWT (sem validar). */
export declare function decodificar(jwt: string | null | undefined): ClaimsGowGarage | null
/** Ajustes opcionais: base do módulo (ex.: import.meta.env.BASE_URL) e URL do login. */
export declare function configurar(opcoes: { base?: string | null; loginUrl?: string }): void
/** Base atual usada pelo api(), terminada em "/". */
export declare function baseDoModulo(): string

export interface ItemMenu {
  id: 'inicio' | Modulo
  nome: string
  href: string
}
export declare const ITENS_MENU: readonly ItemMenu[]

/** <gow-garage-shell modulo="pecas" titulo="..." publico> */
export declare class GowGarageShell extends HTMLElement {}

declare global {
  interface HTMLElementTagNameMap {
    'gow-garage-shell': GowGarageShell
  }
}
