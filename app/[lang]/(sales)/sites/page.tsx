import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cases } from "@/app/components/sales/cases";
import { Closing } from "@/app/components/sales/closing";
import { SalesHero } from "@/app/components/sales/hero";
import { Pricing } from "@/app/components/sales/pricing";
import { PromoBar } from "@/app/components/sales/promo-bar";
import { PromoSwitch } from "@/app/components/sales/promo-switch";
import { SalesHeader } from "@/app/components/sales/sales-header";
import {
  About,
  Audience,
  Comparison,
  Faq,
  Guarantee,
  MonthlyFee,
  Problem,
  Process,
  ProofStrip,
  SectionCta,
  Solution,
  Testimonials,
} from "@/app/components/sales/sections";
import { plans, salesConfig, salesCopy, type SalesCopy } from "@/content/sites";
import { i18n, isValidLocale, ogLocale, type Locale } from "@/lib/i18n";
import { isPromoActive, PROMO_ENDS_AT } from "@/lib/sales/promo";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";
import { SITE_URL } from "@/lib/site";

// Regenera o HTML de hora em hora: depois de PROMO_ENDS_AT a faixa e os preços
// do lote somem do HTML (e do JSON-LD) sem novo deploy. No navegador, o
// PromoSwitch já corrige na hora.
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/sites">): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { meta } = salesCopy[lang];
  const url = `${SITE_URL}/${lang}/sites`;
  return {
    // absolute: o template "%s · Theo Stracke" do layout passaria dos 60 caracteres
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: `/${lang}/sites`,
      languages: {
        ...Object.fromEntries(i18n.locales.map((locale) => [locale, `/${locale}/sites`])),
        "x-default": `/${i18n.defaultLocale}/sites`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "Theo Stracke",
      locale: ogLocale[lang],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

/** ProfessionalService + ofertas (planos com preço, no valor vigente) + FAQPage. */
function structuredData(lang: Locale, copy: SalesCopy, promoActive: boolean) {
  const url = `${SITE_URL}/${lang}/sites`;
  const offers = plans.flatMap((plan) => {
    if (!plan.price) return [];
    const price = promoActive ? plan.price.promo : plan.price.regular;
    return {
      "@type": "Offer",
      name: copy.pricing.plans[plan.id].name,
      description: copy.pricing.plans[plan.id].description,
      price: price.total,
      priceCurrency: "BRL",
      // preço do lote: válido até o fim da promoção (data no formato AAAA-MM-DD)
      ...(promoActive && { priceValidUntil: PROMO_ENDS_AT.slice(0, 10) }),
      url: `${url}#planos`,
    };
  });

  const service = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#service`,
    name: "Theo Stracke",
    description: copy.meta.description,
    url,
    image: `${SITE_URL}/images/theo.webp`,
    email: salesConfig.email,
    ...(salesConfig.whatsappNumber && { telephone: `+${salesConfig.whatsappNumber}` }),
    address: { "@type": "PostalAddress", addressLocality: "Palhoça", addressRegion: "SC", addressCountry: "BR" },
    areaServed: salesConfig.areaServed.map((area) => ({ "@type": area.type, name: area.name })),
    founder: { "@type": "Person", name: "Theo Stracke", url: SITE_URL },
    sameAs: [salesConfig.instagram.url, salesConfig.linkedin],
    knowsLanguage: ["pt-BR", "en", "es"],
    ...(offers.length > 0 && { makesOffer: offers }),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return [service, faq];
}

export default async function SitesPage({ params }: PageProps<"/[lang]/sites">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = salesCopy[lang];
  const promoActive = isPromoActive();

  return (
    <>
      {structuredData(lang, copy, promoActive).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          // "<" escapado: o texto do conteúdo não consegue fechar a tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}

      <SalesHeader
        lang={lang}
        labels={copy.nav}
        whatsappHref={buildWhatsAppLink({ context: "header", lang })}
        quoteHref="#orcamento"
        banner={<PromoSwitch initial={promoActive} promo={<PromoBar lang={lang} t={copy.promo} />} />}
      />

      <main id="main">
        <SalesHero lang={lang} copy={copy} />
        <ProofStrip copy={copy} />
        <Problem copy={copy} />
        <Solution copy={copy} />
        <SectionCta lang={lang} copy={copy} location="solution" />
        <Cases lang={lang} copy={copy} />
        <Audience copy={copy} />
        <Pricing lang={lang} copy={copy} />
        <MonthlyFee copy={copy} />
        <Comparison copy={copy} />
        <SectionCta lang={lang} copy={copy} location="comparison" />
        <Process copy={copy} />
        <Guarantee copy={copy} />
        <SectionCta lang={lang} copy={copy} location="guarantee" />
        <Testimonials copy={copy} />
        <About lang={lang} copy={copy} />
        <Faq copy={copy} />
        <Closing lang={lang} copy={copy} />
      </main>
    </>
  );
}
