import { ArrowLeft } from "lucide-react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SalesHeader } from "@/app/components/sales/sales-header";
import { salesConfig, salesCopy } from "@/content/sites";
import { i18n, isValidLocale } from "@/lib/i18n";
import { fill } from "@/lib/sales/format";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacidade">): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { privacy } = salesCopy[lang];
  return {
    title: privacy.title,
    alternates: {
      canonical: `/${lang}/privacidade`,
      languages: Object.fromEntries(i18n.locales.map((locale) => [locale, `/${locale}/privacidade`])),
    },
  };
}

/** Aviso de privacidade (LGPD) da página de vendas. */
export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacidade">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const t = salesCopy[lang].privacy;

  return (
    <>
      <SalesHeader
        lang={lang}
        labels={salesCopy[lang].nav}
        whatsappHref={buildWhatsAppLink({ context: "header", lang })}
        quoteHref={`/${lang}/sites#orcamento`}
      />
      <main id="main" className="container-editorial max-w-3xl pb-24 pt-12 md:pb-32 md:pt-16">
        <Link
          href={`/${lang}/sites` as Route}
          className="mb-10 inline-flex min-h-12 items-center gap-2 text-base text-white/75 hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.back}
        </Link>
        <h1 className="display text-[clamp(2.4rem,7vw,4.5rem)] text-white">{t.title}</h1>
        <p className="mt-4 text-sm text-white/65">{t.updated}</p>
        <div className="mt-12 flex flex-col gap-10">
          {t.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-medium tracking-tight text-white md:text-2xl">
                {section.title}
              </h2>
              <p className="text-base leading-relaxed text-white/80 md:text-lg">
                {fill(section.text, { email: salesConfig.email })}
              </p>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
