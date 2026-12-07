/**
 * Valores fixos do site do Raphael, direto no código (pedido do Tiago em 2026-12-07).
 *
 * A hospedagem nova ainda não está definida e não vamos depender de cadastro de
 * variáveis de ambiente. Por isso o traqueamento fica aqui: só o GTM no navegador,
 * e as tags (GA4, Google Ads, Meta etc.) são configuradas dentro do container.
 * Uma variável de ambiente com o mesmo nome, se existir e não estiver vazia, ainda
 * tem prioridade (útil para teste local).
 */
import type { Env } from '@/lib/config'

export const FIXED_ENV = {
  // Modo gtm: o site carrega só o GTM e empurra os eventos no dataLayer
  // (trk_page_view, trk_lead, trk_contact...). Nada de pixel/gtag direto no código,
  // para não duplicar o que estiver no container.
  NEXT_PUBLIC_TRACKING_MODE: 'gtm',
  NEXT_PUBLIC_GTM_ID: 'GTM-T93Z4RPT',

  NEXT_PUBLIC_CONSENT_MODE: 'off',
  // Sem Meta Pixel/CAPI no servidor não há para onde mandar pageview do servidor.
  NEXT_PUBLIC_SERVER_PAGEVIEW: 'false',
} as const satisfies Env

/** Env efetivo: o valor do ambiente quando definido, senão o fixo acima. */
export function withFixedEnv(env: Env): Env {
  const out: Env = { ...env }
  for (const [k, v] of Object.entries(FIXED_ENV)) {
    if (!out[k]?.trim()) out[k] = v
  }
  return out
}
