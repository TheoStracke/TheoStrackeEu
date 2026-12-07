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
    return [{ source: "/:lang(pt|en|es)/briefing", destination: "/:lang/sites", statusCode: 301 }];
  },
  // Three e drei são grandes: importa só o que é usado de cada módulo
  experimental: {
    optimizePackageImports: ["@react-three/drei", "lucide-react"],
  },
};

export default nextConfig;
