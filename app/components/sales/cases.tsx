import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { cases, type CaseData, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { DeviceMockup } from "./device-mockup";
import { Section } from "./ui";

interface CasesProps {
  lang: Locale;
  copy: SalesCopy;
}

const linkClass =
  "inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-white/35 px-6 font-display text-base font-medium tracking-tight text-white transition-colors duration-300 hover:border-white hover:bg-white/[0.06]";

/** "Ver site no ar ↗" (nova aba) ou "Ver case →" (página do portfólio). */
function CaseLink({ item, lang, copy }: { item: CaseData; lang: Locale; copy: SalesCopy["cases"] }) {
  if (item.link.type === "live") {
    return (
      <a
        href={item.link.url}
        target="_blank"
        rel="noopener"
        data-track="case_view_live"
        data-track-case={item.id}
        className={linkClass}
      >
        {copy.live}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    );
  }
  return (
    // prefetch desligado: o portfólio traz GSAP, Lenis e Three, que esta página não precisa
    <Link href={`/${lang}/projetos/${item.link.slug}` as Route} prefetch={false} className={linkClass}>
      {copy.caseStudy}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

/** Desafio → o que eu fiz → resultado (a linha de resultado só existe com dado real). */
function CaseStory({ item, copy }: { item: CaseData; copy: SalesCopy["cases"] }) {
  const text = copy.items[item.id];
  const rows = [
    { label: copy.challenge, value: text.challenge },
    { label: copy.solution, value: text.solution },
    ...(text.result ? [{ label: copy.result, value: text.result }] : []),
  ];
  return (
    <dl className="flex flex-col gap-4">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-1 border-t border-line pt-4">
          <dt className="label text-white/60">{row.label}</dt>
          <dd className="text-base leading-relaxed text-white/85">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Portfólio de vendas: sites de cliente em destaque (mockup grande) e, depois,
 * os sistemas num bloco "Também desenvolvo sistemas sob medida".
 * Lista vertical no celular: nada depende de hover nem de swipe.
 */
export function Cases({ lang, copy }: CasesProps) {
  const t = copy.cases;
  const sites = cases.filter((c) => c.kind === "site");
  const systems = cases.filter((c) => c.kind === "system");

  return (
    <Section id="portfolio" eyebrow={t.eyebrow} title={t.title}>
      <ul className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-28">
        {sites.map((item) => {
          const text = t.items[item.id];
          return (
            <li key={item.id} className="sales-reveal grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <DeviceMockup
                sizes="(min-width: 1024px) 50vw, 92vw"
                desktop={{ src: item.desktop, alt: text.alt }}
                mobile={item.mobile ? { src: item.mobile, alt: "" } : null}
              />
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <p className="label text-white/60">{text.segment}</p>
                  <h3 className="display text-[clamp(2rem,4.5vw,3.5rem)] text-white">{text.name}</h3>
                </div>
                <CaseStory item={item} copy={t} />
                <CaseLink item={item} lang={lang} copy={t} />
              </div>
            </li>
          );
        })}
      </ul>

      {systems.length > 0 && (
        <div className="mt-24 flex flex-col gap-8 md:mt-32">
          <h3 className="sales-reveal font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
            {t.systemsLabel}
          </h3>
          <ul className="grid gap-12 md:grid-cols-2 md:gap-8">
            {systems.map((item) => {
              const text = t.items[item.id];
              return (
                <li key={item.id} className="sales-reveal flex flex-col gap-6">
                  <DeviceMockup sizes="(min-width: 768px) 45vw, 92vw" desktop={{ src: item.desktop, alt: text.alt }} />
                  <div className="flex flex-col gap-2">
                    <p className="label text-white/60">{text.segment}</p>
                    <h4 className="font-display text-2xl font-medium tracking-tight text-white">{text.name}</h4>
                  </div>
                  <CaseStory item={item} copy={t} />
                  <CaseLink item={item} lang={lang} copy={t} />
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="sales-reveal mt-16 text-base text-white/70 md:mt-20">{t.footnote}</p>
    </Section>
  );
}
