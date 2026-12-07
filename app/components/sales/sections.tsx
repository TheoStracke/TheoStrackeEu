import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Gauge,
  Globe,
  Headset,
  MessageCircle,
  Minus,
  Palette,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import type { Route } from "next";
import Link from "next/link";
import { proofNames, salesConfig, testimonials, type SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { fill } from "@/lib/sales/format";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { ButtonLink, QUOTE_HREF, Section, WhatsAppButton } from "./ui";

interface SectionProps {
  lang: Locale;
  copy: SalesCopy;
}

// ── CTA recorrente (mesmo verbo e mesma promessa a cada 2–3 seções) ──

export function SectionCta({ lang, copy, location }: SectionProps & { location: string }) {
  return (
    <div className="sales-reveal container-editorial flex flex-col gap-3 pb-4 sm:flex-row sm:items-center">
      <WhatsAppButton href={buildWhatsAppLink({ context: "closing", lang })} context={location} variant="primary">
        {copy.hero.ctaPrimary}
      </WhatsAppButton>
      <ButtonLink
        href={QUOTE_HREF}
        variant="ghost"
        data-track="cta_click"
        data-track-location={location}
        icon={<ArrowDown className="size-4" aria-hidden="true" />}
      >
        {copy.hero.ctaSecondary}
      </ButtonLink>
    </div>
  );
}

// ── 3.2 Prova social: só nomes e números reais; sem dado, a faixa some ──

export function ProofStrip({ copy }: Pick<SectionProps, "copy">) {
  const delivered = salesConfig.sitesDelivered;
  if (proofNames.length === 0 && !delivered) return null;
  return (
    <aside aria-label={copy.proof.label} className="border-y border-line">
      <div className="container-editorial flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
        <p className="label shrink-0 text-white/60">{copy.proof.label}</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 font-display text-lg font-medium tracking-tight text-white/85 md:text-xl">
          {proofNames.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        {delivered && (
          <p className="font-display text-lg font-medium text-white md:ml-auto">
            {fill(copy.proof.delivered, { count: delivered })}
          </p>
        )}
      </div>
    </aside>
  );
}

// ── 3.3 O problema ──

export function Problem({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.problem;
  return (
    <Section id="problema" eyebrow={t.eyebrow} title={t.title}>
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 md:mt-16">
        {t.pains.map((pain, i) => (
          <li key={pain} className="sales-reveal flex gap-5 bg-background p-6 md:p-9">
            <span className="label pt-1.5 text-white/50">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-lg leading-snug text-white/90 md:text-2xl md:tracking-tight">{pain}</p>
          </li>
        ))}
      </ul>
      <p className="sales-reveal mt-10 max-w-2xl font-display text-xl font-medium leading-snug tracking-tight text-white md:mt-14 md:text-3xl">
        {t.closing}
      </p>
    </Section>
  );
}

// ── 3.4 A solução ──

const BENEFIT_ICONS = [Gauge, Search, MessageCircle, Palette, Sparkles, Headset];

export function Solution({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.solution;
  const support = salesConfig.supportDays;
  return (
    <Section id="solucao" eyebrow={t.eyebrow} title={t.title}>
      <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
        {t.items.map((item, i) => {
          const Icon = BENEFIT_ICONS[i] ?? Sparkles;
          const isSupport = i === t.items.length - 1;
          const text = isSupport && support ? fill(t.supportWithDays, { days: support }) : item.text;
          return (
            <li key={item.title} className="sales-reveal flex flex-col gap-4 border-t border-line pt-6">
              <Icon className="size-6 text-white" aria-hidden="true" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-medium tracking-tight text-white md:text-2xl">{item.title}</h3>
              <p className="text-base leading-relaxed text-white/75">{text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

// ── 3.6 Para quem é: cada segmento pré-preenche o formulário ──

export function Audience({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.audience;
  return (
    <Section
      id="para-quem"
      eyebrow={t.eyebrow}
      title={t.title}
      intro={<p className="text-lg text-white/75">{t.text}</p>}
    >
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
        {t.groups.map((group) => (
          <div key={group.title} className="sales-reveal flex flex-col gap-4">
            <h3 className="label text-white/60">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.segments.map((segment) => (
                <li key={segment}>
                  <a
                    href={QUOTE_HREF}
                    data-prefill-segment={segment}
                    data-track="segment_select"
                    data-track-segment={segment}
                    className="flex min-h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-base text-white/90 transition-colors duration-300 hover:border-white hover:text-white"
                  >
                    {segment}
                    <ArrowDown className="size-3.5 text-white/50" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── 3.8 Comparativo: tabela no desktop, cards empilhados no celular ──

function CellValue({ value, copy }: { value: string; copy: SalesCopy["comparison"] }) {
  if (value === "yes")
    return (
      <span className="inline-flex items-center gap-2 text-white">
        <Check className="size-5" aria-hidden="true" />
        <span className="sr-only">{copy.yes}</span>
      </span>
    );
  if (value === "no")
    return (
      <span className="inline-flex items-center gap-2 text-white/55">
        <X className="size-5" aria-hidden="true" />
        <span className="sr-only">{copy.no}</span>
      </span>
    );
  if (value === "none")
    return (
      <span className="text-white/55">
        <Minus className="size-5" aria-hidden="true" />
        <span className="sr-only">—</span>
      </span>
    );
  return <span>{value}</span>;
}

export function Comparison({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.comparison;
  const mine = t.columns.length - 1;
  return (
    <Section id="comparativo" eyebrow={t.eyebrow} title={t.title}>
      {/* desktop */}
      <div className="sales-reveal mt-12 hidden overflow-hidden rounded-2xl border border-line md:mt-16 md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">{t.title}</caption>
          <thead>
            <tr className="border-b border-line">
              <td className="p-6" />
              {t.columns.map((column, i) => (
                <th
                  key={column}
                  scope="col"
                  className={`p-6 font-display text-lg font-medium tracking-tight ${i === mine ? "bg-white/[0.06] text-white" : "text-white/70"}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th scope="row" className="p-6 text-base font-normal text-white/80">
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td
                    key={i}
                    className={`p-6 text-base ${i === mine ? "bg-white/[0.06] font-medium text-white" : "text-white/70"}`}
                  >
                    <CellValue value={cell} copy={t} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* celular: um card por critério */}
      <ul className="mt-12 flex flex-col gap-3 md:hidden">
        {t.rows.map((row) => (
          <li key={row.label} className="sales-reveal rounded-2xl border border-line p-5">
            <h3 className="mb-4 font-display text-lg font-medium tracking-tight text-white">{row.label}</h3>
            <dl className="grid gap-2 text-base">
              {row.cells.map((cell, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between gap-4 rounded-lg px-3 py-2 ${i === mine ? "bg-white/[0.08] text-white" : "text-white/70"}`}
                >
                  <dt className="text-sm">{t.columns[i]}</dt>
                  <dd className="text-right">
                    <CellValue value={cell} copy={t} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// ── 3.9 Como funciona ──

/** O que a mensalidade cobre + a pergunta do domínio. */
export function MonthlyFee({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.monthly;
  return (
    <Section id="mensalidade" eyebrow={t.eyebrow} title={t.title}>
      <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-[1.5fr_1fr]">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {t.items.map((item) => (
            <li key={item} className="sales-reveal flex gap-4 bg-background p-6 md:p-8">
              <Check className="mt-1 size-5 shrink-0 text-white" aria-hidden="true" />
              <span className="text-lg leading-snug text-white">{item}</span>
            </li>
          ))}
        </ul>
        <div className="sales-reveal flex flex-col gap-4 rounded-2xl border border-line p-6 md:p-8">
          <Globe className="size-7 text-white" strokeWidth={1.5} aria-hidden="true" />
          <h3 className="font-display text-xl font-medium tracking-tight text-white md:text-2xl">{t.domainQuestion}</h3>
          <p className="text-base leading-relaxed text-white/75 md:text-lg">{t.domainAnswer}</p>
        </div>
      </div>
    </Section>
  );
}

export function Process({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.process;
  return (
    <Section id="processo" eyebrow={t.eyebrow} title={t.title}>
      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-16 md:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, i) => (
          <li key={step.strong} className="sales-reveal flex flex-col gap-6 bg-background p-6 md:p-8">
            <span className="display text-5xl text-white">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-lg leading-relaxed text-white/75 md:text-xl">
              <strong className="font-display font-medium tracking-tight text-white">{step.strong}</strong>
              {step.rest}
            </p>
          </li>
        ))}
      </ol>
      <p className="sales-reveal mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-white/70">
        {t.briefing}
        <a
          href={salesConfig.briefingFormUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 items-center gap-1.5 text-white underline underline-offset-4 hover:no-underline"
        >
          {t.briefingCta}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </p>
    </Section>
  );
}

// ── 3.10 Garantia ──

export function Guarantee({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.guarantee;
  return (
    <section id="garantia" aria-labelledby="garantia-title" className="container-editorial py-12 md:py-20">
      <div className="sales-reveal flex flex-col gap-6 rounded-[clamp(1.5rem,3vw,2.5rem)] border border-white/20 bg-white/[0.04] p-8 md:flex-row md:items-center md:gap-12 md:p-14">
        <ShieldCheck className="size-14 shrink-0 text-white md:size-20" strokeWidth={1.2} aria-hidden="true" />
        <div className="flex flex-col gap-4">
          <p className="label text-white/65">{t.eyebrow}</p>
          <h2 id="garantia-title" className="display text-[clamp(1.9rem,4.5vw,3.75rem)] text-balance text-white">
            {t.title}
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-white/80">{t.text}</p>
        </div>
      </div>
    </section>
  );
}

// ── 3.11 Depoimentos: apenas reais; lista vazia = seção some ──

export function Testimonials({ copy }: Pick<SectionProps, "copy">) {
  if (testimonials.length === 0) return null;
  const t = copy.testimonials;
  return (
    <Section id="depoimentos" eyebrow={t.eyebrow} title={t.title}>
      <ul className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <li key={item.name} className="sales-reveal">
            <figure className="flex h-full flex-col gap-6 rounded-2xl border border-line p-6 md:p-8">
              <blockquote className="text-lg leading-relaxed text-white/90">“{item.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                {item.photo && (
                  <Image src={item.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                )}
                <div className="flex flex-col">
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="text-sm text-white/65">{item.role}</span>
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener"
                    className="ml-auto inline-flex min-h-12 items-center gap-1 text-sm text-white underline underline-offset-4"
                  >
                    {t.visit}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// ── 3.12 Quem vai fazer o seu site ──

export function About({ lang, copy }: SectionProps) {
  const t = copy.about;
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="container-editorial py-20 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="sales-reveal relative aspect-square w-full max-w-sm overflow-hidden rounded-[clamp(1.25rem,3vw,2rem)] bg-white/5">
          <Image
            src="/images/theo.webp"
            alt={t.photoAlt}
            fill
            sizes="(min-width: 768px) 24rem, 90vw"
            className="object-cover"
          />
        </div>
        <div className="sales-reveal flex flex-col gap-6">
          <p className="label flex items-center gap-3 text-white/65">
            <span className="h-px w-8 bg-white/30" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h2 id="sobre-title" className="display text-[clamp(2.1rem,6vw,4.75rem)] text-white">
            {t.title}
          </h2>
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-xl text-lg leading-relaxed text-white/80">
              {paragraph}
            </p>
          ))}
          <Link
            href={`/${lang}` as Route}
            prefetch={false}
            className="inline-flex min-h-12 w-fit items-center gap-2 text-base text-white underline underline-offset-4 hover:no-underline"
          >
            {t.portfolio}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── 3.13 FAQ: <details>/<summary> nativo (teclado e leitor de tela sem JS) ──

export function Faq({ copy }: Pick<SectionProps, "copy">) {
  const t = copy.faq;
  return (
    <Section id="faq" eyebrow={t.eyebrow} title={t.title}>
      <div className="mt-12 border-b border-line md:mt-16">
        {t.items.map((item) => (
          <details key={item.q} className="sales-reveal group border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-medium tracking-tight text-white md:text-2xl [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus
                className="size-5 shrink-0 text-white/70 transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="max-w-3xl pb-7 text-base leading-relaxed text-white/80 md:text-lg">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
