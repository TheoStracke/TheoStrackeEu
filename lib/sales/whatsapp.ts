import { salesConfig, salesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill, whatsappUrl } from "./format";

// ── Links de WhatsApp com mensagem pré-preenchida por origem ──

export type WhatsAppContext = "hero" | "header" | "dock" | "closing" | "package";

interface WhatsAppLinkOptions {
  context: WhatsAppContext;
  lang: Locale;
  /** nome do pacote (contexto "package") */
  value?: string;
}

/** Monta o texto padrão de cada origem (content/sites.ts → whatsapp). */
function messageFor({ context, lang, value }: WhatsAppLinkOptions): string {
  const t = salesCopy[lang].whatsapp;
  if (context === "package" && value) return fill(t.package, { package: value });
  if (context === "hero" || context === "header") return t.hero;
  return t.generic;
}

/**
 * https://wa.me/{número}?text=... — ou null enquanto o número não estiver
 * configurado (os botões de WhatsApp se escondem sozinhos).
 */
export function buildWhatsAppLink(options: WhatsAppLinkOptions): string | null {
  const number = salesConfig.whatsappNumber;
  if (!number) return null;
  return whatsappUrl(number, messageFor(options));
}
