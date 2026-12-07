import { ArrowRight } from "lucide-react";
import type { SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill } from "@/lib/sales/format";
import { formatPromoEnd } from "@/lib/sales/promo";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { WhatsappIcon } from "../ui/icons";

interface PromoBarProps {
  lang: Locale;
  t: SalesCopy["promo"];
}

/**
 * Faixa do lote no topo da página. Quem decide se aparece é o PromoSwitch
 * (PROMO_ENDS_AT em lib/sales/promo.ts). No celular o botão vira um link
 * sublinhado para a faixa não roubar a primeira dobra.
 */
export function PromoBar({ lang, t }: PromoBarProps) {
  const href = buildWhatsAppLink({ context: "promo", lang });
  return (
    <aside aria-label={t.label.replace(/:$/, "")} className="bg-accent text-background">
      <div className="container-editorial flex flex-col items-center gap-x-5 py-1.5 text-center text-sm leading-snug sm:flex-row sm:justify-center sm:py-2 md:text-base">
        <p className="pt-1 text-balance sm:pt-0">
          <strong className="font-semibold">{t.label}</strong> {fill(t.text, { date: formatPromoEnd(lang) })}
        </p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener"
            data-track="whatsapp_click"
            data-track-context="promo"
            data-wa=""
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-display font-semibold underline underline-offset-4 sm:rounded-full sm:bg-background sm:px-5 sm:text-white sm:no-underline"
          >
            <WhatsappIcon className="hidden size-4 sm:block" />
            {t.cta}
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </aside>
  );
}
