import { notFound } from "next/navigation";
import { SmoothScroll } from "@/app/components/providers/smooth-scroll";
import { Cursor } from "@/app/components/ui/cursor";
import { getDictionary } from "@/lib/getDictionary";
import { isValidLocale } from "@/lib/i18n";

/**
 * Camada do portfólio: rolagem suave (Lenis no ticker do GSAP) e cursor
 * contextual. Fica fora do layout raiz para que a página de vendas (/sites)
 * não baixe nada disso.
 */
export default async function PortfolioLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const { cursor } = await getDictionary(lang);

  return (
    <SmoothScroll>
      {children}
      <Cursor labels={cursor} />
    </SmoothScroll>
  );
}
