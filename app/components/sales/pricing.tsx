import clsx from "clsx";
import { Check } from "lucide-react";
import { plans, type PlanPrice, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill, formatBRL } from "@/lib/sales/format";
import { isPromoActive } from "@/lib/sales/promo";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { PromoSwitch } from "./promo-switch";
import { Section, WhatsAppButton } from "./ui";

interface PricingProps {
  lang: Locale;
  copy: SalesCopy;
}

interface PriceProps {
  lang: Locale;
  t: SalesCopy["pricing"];
  price: PlanPrice;
  /** preço cheio riscado (só durante o lote) */
  was?: number;
}

/** Preço de criação + parcelamento. No lote: preço cheio riscado, preço do lote e selo. */
function Price({ lang, t, price, was }: PriceProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm text-white/65">{t.creation}</span>
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        {was !== undefined && (
          <s className="font-display text-xl text-white/50 decoration-white/60">
            <span className="sr-only">{t.was} </span>
            {formatBRL(was, lang)}
          </s>
        )}
        <span className="display text-[2.75rem] leading-none text-white">
          {was !== undefined && <span className="sr-only">{t.now} </span>}
          {formatBRL(price.total, lang)}
        </span>
        {was !== undefined && (
          <span className="label self-center rounded-full bg-accent px-2.5 py-1 text-background">{t.promoTag}</span>
        )}
      </p>
      <span className="text-base text-white/75">
        {fill(t.installments, { count: price.count, value: formatBRL(price.installment, lang) })}
      </span>
    </div>
  );
}

/**
 * Quatro planos (o Profissional com o selo "Mais escolhido"). Cada botão
 * abre o WhatsApp com a mensagem daquele plano. O preço do lote vale até
 * PROMO_ENDS_AT; depois, os cards mostram só o preço cheio.
 */
export function Pricing({ lang, copy }: PricingProps) {
  const t = copy.pricing;
  const promoActive = isPromoActive();

  return (
    <Section id="planos" eyebrow={t.eyebrow} title={t.title}>
      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 min-[1360px]:grid-cols-4">
        {plans.map((plan) => {
          const text = t.plans[plan.id];
          return (
            <li
              key={plan.id}
              className={clsx(
                "sales-reveal relative flex flex-col gap-7 rounded-[1.75rem] border p-7 md:p-8",
                plan.featured ? "border-white/60 bg-white/[0.06]" : "border-line",
              )}
            >
              {plan.featured && (
                <span className="label absolute -top-3 left-7 rounded-full bg-white px-3 py-1.5 text-background">
                  {t.featured}
                </span>
              )}

              <div className="flex flex-col gap-3">
                <h3 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">{text.name}</h3>
                <p className="text-base leading-relaxed text-white/75">{text.description}</p>
                {text.example && <p className="font-mono text-sm break-words text-white/60">{text.example}</p>}
              </div>

              <div className="flex flex-col gap-4">
                {plan.price ? (
                  <PromoSwitch
                    initial={promoActive}
                    promo={<Price lang={lang} t={t} price={plan.price.promo} was={plan.price.regular.total} />}
                    regular={<Price lang={lang} t={t} price={plan.price.regular} />}
                  />
                ) : (
                  <div className="flex flex-col gap-1.5">
                    <span className="text-sm text-white/65">{t.value}</span>
                    <span className="display text-4xl leading-none text-white">{t.onRequest}</span>
                  </div>
                )}
                {plan.monthly !== null && (
                  <p className="border-t border-line pt-4 text-base font-medium text-white">
                    {fill(t.monthly, { value: formatBRL(plan.monthly, lang) })}
                  </p>
                )}
              </div>

              {text.includes.length > 0 && (
                <ul className="flex flex-col gap-3 border-t border-line pt-6">
                  {text.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-base text-white/85">
                      <Check className="mt-0.5 size-5 shrink-0 text-white" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {text.ideal && <p className="text-sm leading-relaxed text-white/65">{text.ideal}</p>}

              <WhatsAppButton
                href={buildWhatsAppLink({ context: "plan", lang, plan: plan.id })}
                context="plan"
                variant={plan.featured ? "primary" : "outline"}
                data-track-plan={plan.id}
                className="mt-auto w-full"
              >
                {text.cta}
              </WhatsAppButton>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
