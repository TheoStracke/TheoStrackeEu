import clsx from "clsx";
import { ArrowDown, Check } from "lucide-react";
import { packages, salesConfig, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill, formatBRL, monthName } from "@/lib/sales/format";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { ButtonLink, QUOTE_HREF, Section, WhatsAppButton } from "./ui";

interface PricingProps {
  lang: Locale;
  copy: SalesCopy;
}

/**
 * Três pacotes com o do meio em destaque (ancoragem). Preço, prazo, revisões
 * e páginas só aparecem quando preenchidos em content/sites.ts.
 */
export function Pricing({ lang, copy }: PricingProps) {
  const t = copy.pricing;
  const terms = [
    salesConfig.installments && fill(t.installments, { count: salesConfig.installments }),
    salesConfig.downPaymentPercent && fill(t.downPayment, { percent: salesConfig.downPaymentPercent }),
  ].filter((line): line is string => !!line);
  const slots = salesConfig.monthlySlots;

  return (
    <Section id="pacotes" eyebrow={t.eyebrow} title={t.title} intro={<p className="text-lg text-white/75">{t.text}</p>}>
      <ul className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:items-stretch">
        {packages.map((pkg) => {
          const text = t.packages[pkg.id];
          const meta = [
            pkg.deliveryDays && fill(t.delivery, { days: pkg.deliveryDays }),
            pkg.revisions && fill(t.revisions, { count: pkg.revisions }),
            pkg.maxPages && fill(t.pages, { count: pkg.maxPages }),
          ].filter((line): line is string => !!line);

          return (
            <li
              key={pkg.id}
              className={clsx(
                "sales-reveal relative flex flex-col gap-8 rounded-[1.75rem] border p-7 md:p-9",
                pkg.featured ? "border-white/60 bg-white/[0.06]" : "border-line",
              )}
            >
              {pkg.featured && (
                <span className="label absolute -top-3 left-7 rounded-full bg-white px-3 py-1.5 text-background">
                  {t.featured}
                </span>
              )}

              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">{text.name}</h3>
                <p className="text-base leading-relaxed text-white/75">{text.description}</p>
              </div>

              <div className="flex flex-col gap-1">
                {pkg.priceFrom ? (
                  <>
                    <span className="text-sm text-white/65">{t.from}</span>
                    <span className="display text-5xl text-white">{formatBRL(pkg.priceFrom, lang)}</span>
                  </>
                ) : (
                  <span className="display text-4xl text-white">{t.onRequest}</span>
                )}
                {meta.length > 0 && (
                  <ul className="mt-3 flex flex-col gap-1 text-sm text-white/75">
                    {meta.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>

              <ul className="flex flex-col gap-3 border-t border-line pt-6">
                {text.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-white/85">
                    <Check className="mt-0.5 size-5 shrink-0 text-white" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-2">
                <ButtonLink
                  href={QUOTE_HREF}
                  variant={pkg.featured ? "primary" : "outline"}
                  data-prefill-package={pkg.id}
                  data-track="package_select"
                  data-track-package={pkg.id}
                  aria-label={`${t.cta}: ${text.name}`}
                  icon={<ArrowDown className="size-4" aria-hidden="true" />}
                >
                  {t.cta}
                </ButtonLink>
                <WhatsAppButton
                  href={buildWhatsAppLink({ context: "package", lang, value: text.name })}
                  context="package"
                  variant="ghost"
                  aria-label={`${t.askWhatsapp}: ${text.name}`}
                >
                  {t.askWhatsapp}
                </WhatsAppButton>
              </div>
            </li>
          );
        })}
      </ul>

      {(terms.length > 0 || slots) && (
        <div className="sales-reveal mt-8 flex flex-col gap-2 text-base text-white/80 md:flex-row md:gap-8">
          {terms.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {slots && (
            <p className="font-medium text-white">
              {fill(t.slots, { month: monthName(slots.month, lang), count: slots.count })}
            </p>
          )}
        </div>
      )}
    </Section>
  );
}
