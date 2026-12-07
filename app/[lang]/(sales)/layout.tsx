import { notFound } from "next/navigation";
import { Consent } from "@/app/components/sales/consent";
import { SalesFooter } from "@/app/components/sales/sales-footer";
import { SalesHeader } from "@/app/components/sales/sales-header";
import { SalesTracker } from "@/app/components/sales/tracker";
import { salesCopy } from "@/content/sites";
import { isValidLocale } from "@/lib/i18n";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";

/**
 * Camada comercial (/sites e /privacidade): sem Lenis, GSAP, Three, cursor
 * nem preloader. Header mínimo, rodapé, rastreamento e consentimento.
 */
export default async function SalesLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = salesCopy[lang];
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const hasTrackers = Boolean(gaId || pixelId);

  return (
    <>
      <SalesHeader
        lang={lang}
        labels={copy.nav}
        whatsappHref={buildWhatsAppLink({ context: "header", lang })}
        quoteHref={`/${lang}/sites#orcamento`}
      />
      {children}
      <SalesFooter lang={lang} copy={copy} hasTrackers={hasTrackers} />
      {hasTrackers && (
        <Consent gaId={gaId} pixelId={pixelId} privacyHref={`/${lang}/privacidade`} labels={copy.consent} />
      )}
      <SalesTracker />
    </>
  );
}
