import { ImageResponse } from "next/og";
import { salesCopy } from "@/content/sites";
import { TS_LOGO } from "@/lib/brand";
import { i18n, isValidLocale } from "@/lib/i18n";

// Imagem própria da página de vendas: é ela que aparece quando o link vai pelo WhatsApp
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Theo Stracke — Criação de sites";

export function generateStaticParams() {
  return i18n.locales.map((lang) => ({ lang }));
}

export default async function SalesOpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { meta } = salesCopy[isValidLocale(lang) ? lang : i18n.defaultLocale];
  const [t, s, dot] = TS_LOGO.paths;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        backgroundColor: "#080808",
        backgroundImage: "radial-gradient(circle at 88% 12%, rgba(255,49,49,0.18), transparent 42%)",
        color: "#e6e6e6",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <svg width="118" height="70" viewBox={`0 0 ${TS_LOGO.viewBox.width} ${TS_LOGO.viewBox.height}`}>
          <path d={t} fill="#e6e6e6" />
          <path d={s} fill="#e6e6e6" />
          <path d={dot} fill="#ff3131" />
        </svg>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#b5b5b5" }}>
          {meta.ogEyebrow}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
          lineHeight: 1,
          color: "#ffffff",
          maxWidth: 1000,
        }}
      >
        {meta.ogTitle}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.18)",
          paddingTop: 28,
          fontSize: 28,
          color: "#d0d0d0",
        }}
      >
        <span>Theo Stracke</span>
        <span
          style={{
            display: "flex",
            backgroundColor: "#ff3131",
            color: "#080808",
            padding: "14px 28px",
            borderRadius: 999,
            fontWeight: 700,
          }}
        >
          {`theostracke.work/${lang}/sites`}
        </span>
      </div>
    </div>,
    size,
  );
}
