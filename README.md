# Theo Stracke — Portfólio

Portfólio em formato de narrativa por capítulos, guiado por scroll. Um palco 3D persistente — milhares de partículas na GPU — muda de forma a cada capítulo da trajetória (logo, órbita, livro, terreno noturno, chuva de dados, logo TR, constelação de skills, ondulação, módulos de ERP, galáxia e globo).

**Produção:** https://theostracke.work · **Idiomas:** pt (padrão), en, es

## Stack

Next.js 16 (App Router, Turbopack) · React 19.3 · TypeScript 6 · Tailwind CSS 4 · GSAP 3.15 (ScrollTrigger, SplitText, DrawSVG, ScrambleText) · Lenis 1.3 · Three.js 0.186 · React Three Fiber 9 + drei 10 · d3-force.

## Destaques técnicos

- **Morph de partículas sem custo de CPU:** as 11 formas vivem num `DataArrayTexture`; o shader (GLSL3) interpola entre camadas, com atraso por partícula, turbulência de trânsito, neblina, "lanterna", repulsão do cursor e pulso no clique.
- **Coreografia declarativa:** `lib/stage/layouts.ts` define cada keyframe; os capítulos só registram _quando_ (posição de scroll, inclusive dentro de pins).
- **Loader sem corte:** o logo "TS." desenhado em SVG vira partículas no mesmo lugar e viaja até o hero.
- **Transições reversíveis:** máscaras por `clip-path`, SplitText por linha/letra, pins narrativos (GSAP `matchMedia`).
- **View Transitions:** a prévia do projeto vira o hero do case study (`/[lang]/projetos/[slug]`).
- **Acessibilidade e fallback:** mobile, `prefers-reduced-motion` e navegadores sem WebGL2 recebem a versão sem 3D (o Three nem é baixado); skip link, foco visível, menu com focus trap.
- **i18n tipado:** o schema nasce do `pt.json`, e a compilação falha se `en`/`es` divergirem.

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

Requer Node 20.9+. Variáveis opcionais:

| Variável                    | Efeito                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`      | URL canônica (metadata, sitemap, JSON-LD)                                                  |
| `MAINTENANCE_MODE=true`     | redireciona tudo para `/{locale}/maintenance`                                              |
| `NEXT_PUBLIC_GA_ID`         | GA4 na página de vendas — só carrega depois do consentimento                               |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel na página de vendas — idem                                                      |

Sem `NEXT_PUBLIC_GA_ID` nem `NEXT_PUBLIC_META_PIXEL_ID`, o banner de cookies nem aparece. Para conferir os eventos sem ferramenta nenhuma, abra a página com `?debug_track=1` e veja o console.

## Página de vendas (`/[lang]/sites`)

Todo o conteúdo editável — número de WhatsApp, preços, prazos, cases, depoimentos e o texto nos 3 idiomas — fica em [`content/sites.ts`](./content/sites.ts). Campos `null` marcados com `TODO:` escondem o trecho correspondente da página (ex.: sem número de WhatsApp, os botões de WhatsApp somem e o formulário envia por e-mail; sem depoimentos, a seção não aparece). Nada de número inventado: preencha só com dado real.

`/[lang]/briefing` redireciona (301) para `/[lang]/sites`.

## Estrutura

```
app/
  [lang]/              layout raiz (html/fontes/metadata) e OG
    (portfolio)/       home, case studies e manutenção (Lenis + cursor)
    (sales)/           /sites (página de vendas) e /privacidade
  components/
    chapters/          um componente por capítulo
    sales/             seções, formulário, dock de conversão, consentimento
    stage/             canvas R3F + campo de partículas
    motion/            SplitReveal, MaskReveal, FadeReveal, Magnetic, Counter
    providers/         Lenis + GSAP ticker, âncoras
    ui/                header, menu, cursor, HUD, ícones
content/sites.ts       conteúdo da página de vendas (pt/en/es)
lib/
  sales/               WhatsApp, analytics (UTM + eventos), formatação
  stage/               formas, layouts (keyframes), shaders, store
  gsap.ts, media.ts, brand.ts, chapters.ts, i18n.ts, skills-layout.ts
dictionaries/          pt.json · en.json · es.json
proxy.ts               idioma por cookie/Accept-Language + modo manutenção
```

As convenções do projeto e o radar de versões ficam em [`persona.md`](./persona.md).
