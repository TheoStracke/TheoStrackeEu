import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // O briefing virou a página de vendas. 301 explícito (permanent: true responde 308).
  // Redirects do next.config rodam antes do proxy.ts: /briefing sem idioma
  // ganha o prefixo no proxy e cai aqui em seguida.
  async redirects() {
    // Link curto do WhatsApp para a bio do Instagram (o Instagram às vezes bloqueia wa.me).
    // 307 de propósito: dá para trocar o número ou a mensagem sem cache preso nos navegadores.
    const whatsapp =
      "https://wa.me/5548984987760?text=Oi%20Theo%2C%20vim%20do%20Instagram%20e%20quero%20um%20site";
    return [
      { source: "/:lang(pt|en|es)/briefing", destination: "/:lang/sites", statusCode: 301 },
      { source: "/zap", destination: whatsapp, statusCode: 307 },
      { source: "/:lang(pt|en|es)/zap", destination: whatsapp, statusCode: 307 },
    ];
  },
  // Three e drei são grandes: importa só o que é usado de cada módulo
  experimental: {
    optimizePackageImports: ["@react-three/drei", "lucide-react"],
  },
};

export default nextConfig;
