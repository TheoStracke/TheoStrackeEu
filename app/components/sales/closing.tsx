import { SearchCheck } from "lucide-react";
import { budgetRanges, salesConfig, type PackageId, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill, formatBRL } from "@/lib/sales/format";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { LeadForm } from "./lead-form";
import { QUOTE_ID, WhatsAppButton } from "./ui";

interface ClosingProps {
  lang: Locale;
  copy: SalesCopy;
}

/** Faixas de investimento em reais, já no idioma ("Até R$ 1.500", "R$ 1.500 a R$ 3.000"...). */
function budgetLabels(lang: Locale, t: SalesCopy["form"]): string[] {
  return budgetRanges.map(([min, max]) => {
    if (min === null && max !== null) return fill(t.budgetUpTo, { max: formatBRL(max, lang) });
    if (min !== null && max === null) return fill(t.budgetAbove, { min: formatBRL(min, lang) });
    return fill(t.budgetBetween, { min: formatBRL(min ?? 0, lang), max: formatBRL(max ?? 0, lang) });
  });
}

/**
 * Chamada final (WhatsApp) + formulário de análise gratuita (ao lado no
 * desktop, abaixo no celular). O formulário em si não muda.
 */
export function Closing({ lang, copy }: ClosingProps) {
  const t = copy.closing;
  // O formulário ainda aceita os ids antigos de pacote no pré-preenchimento
  // (nenhum botão da página usa mais): mapeados para os planos equivalentes.
  const plansText = copy.pricing.plans;
  const packageNames: Record<PackageId, string> = {
    landing: plansText.essencial.name,
    site: plansText.profissional.name,
    custom: plansText["sob-medida"].name,
  };
  const responseIn = salesConfig.responseHours ? fill(copy.form.responseIn, { hours: salesConfig.responseHours }) : "";

  return (
    <section
      id={QUOTE_ID}
      aria-labelledby={`${QUOTE_ID}-title`}
      // o botão flutuante de WhatsApp se esconde aqui para não cobrir o formulário
      data-wa-float-hide=""
      className="container-editorial scroll-mt-20 py-20 md:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-col gap-5">
            <p className="label flex items-center gap-3 text-white/65">
              <span className="h-px w-8 bg-white/30" aria-hidden="true" />
              {t.eyebrow}
            </p>
            <h2 id={`${QUOTE_ID}-title`} className="display text-[clamp(2.4rem,7vw,5.5rem)] text-balance text-white">
              {t.title}
            </h2>
            <p className="max-w-lg text-lg leading-relaxed text-white/80">{t.text}</p>
          </div>

          {salesConfig.whatsappNumber && (
            <div className="flex flex-col gap-3">
              <WhatsAppButton
                href={buildWhatsAppLink({ context: "closing", lang })}
                context="closing"
                variant="primary"
                className="w-full sm:w-fit"
              >
                {t.whatsappCta}
              </WhatsAppButton>
              <p className="text-base text-white/75">{salesConfig.whatsappDisplay}</p>
            </div>
          )}

          <div className="flex gap-4 rounded-2xl border border-line p-5">
            <SearchCheck className="mt-0.5 size-6 shrink-0 text-white" strokeWidth={1.5} aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-medium tracking-tight text-white">{t.auditTitle}</h3>
              <p className="text-base leading-relaxed text-white/75">{t.auditText}</p>
            </div>
          </div>
        </div>

        <LeadForm
          lang={lang}
          t={copy.form}
          packageNames={packageNames}
          budgetOptions={budgetLabels(lang, copy.form)}
          responseIn={responseIn}
          whatsappNumber={salesConfig.whatsappNumber}
          email={salesConfig.email}
        />
      </div>
    </section>
  );
}
