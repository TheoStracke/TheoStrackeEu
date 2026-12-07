// ── Rastreamento da página de vendas (somente no navegador) ──
// track() fala com o GA4 e o Meta Pixel apenas se eles foram carregados
// (consentimento dado + ID configurado). Sem eles, nada sai do navegador.
// Para testar em produção: abra /pt/sites?debug_track=1 e veja o console.

export type SalesEvent =
  | "cta_click"
  | "whatsapp_click"
  | "package_select"
  | "segment_select"
  | "form_start"
  | "form_step_complete"
  | "form_submit_success"
  | "form_submit_error"
  | "case_view_live";

export type EventParams = Record<string, string | number>;

type Command = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Command;
    fbq?: Command & { callMethod?: Command; queue?: unknown[]; loaded?: boolean; version?: string; push?: Command };
    _fbq?: Window["fbq"];
  }
}

const DEBUG_KEY = "sales-debug-track";
const ATTRIBUTION_KEY = "sales-attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

// Eventos do funil que viram eventos-padrão no Meta (otimização de campanhas)
const META_STANDARD: Partial<Record<SalesEvent, string>> = {
  whatsapp_click: "Contact",
  form_submit_success: "Lead",
};

function safeSession<T>(fn: (storage: Storage) => T): T | null {
  try {
    return fn(window.sessionStorage);
  } catch {
    // modo privado/bloqueado: segue sem persistir
    return null;
  }
}

function debugEnabled(): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  if (new URLSearchParams(window.location.search).has("debug_track")) {
    safeSession((s) => s.setItem(DEBUG_KEY, "1"));
    return true;
  }
  return safeSession((s) => s.getItem(DEBUG_KEY) === "1") ?? false;
}

export function track(event: SalesEvent, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  if (window.fbq) {
    const standard = META_STANDARD[event];
    if (standard) window.fbq("track", standard, params);
    else window.fbq("trackCustom", event, params);
  }
  if (debugEnabled()) console.info("[track]", event, params);
}

// ── Atribuição: UTMs e referrer da PRIMEIRA página vista na sessão ──

export type Attribution = Partial<Record<(typeof UTM_KEYS)[number] | "referrer" | "landing", string>>;

export function captureAttribution(): void {
  safeSession((storage) => {
    if (storage.getItem(ATTRIBUTION_KEY)) return;
    const query = new URLSearchParams(window.location.search);
    const data: Attribution = { landing: window.location.pathname };
    for (const key of UTM_KEYS) {
      const value = query.get(key);
      if (value) data[key] = value.slice(0, 120);
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      data.referrer = document.referrer.slice(0, 200);
    }
    storage.setItem(ATTRIBUTION_KEY, JSON.stringify(data));
  });
}

export function getAttribution(): Attribution {
  const raw = safeSession((s) => s.getItem(ATTRIBUTION_KEY));
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Attribution;
  } catch {
    return {};
  }
}

/** "google / cpc / natal · instagram.com" — vazio quando não há UTM nem referrer. */
export function describeAttribution(data: Attribution = getAttribution()): string {
  const utm = [data.utm_source, data.utm_medium, data.utm_campaign, data.utm_content, data.utm_term]
    .filter(Boolean)
    .join(" / ");
  let referrer = "";
  try {
    if (data.referrer) referrer = new URL(data.referrer).hostname;
  } catch {
    // referrer malformado: ignora
  }
  return [utm, referrer].filter(Boolean).join(" · ");
}
