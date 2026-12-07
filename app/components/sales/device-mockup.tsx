import clsx from "clsx";
import Image from "next/image";

interface DeviceMockupProps {
  desktop: { src: string; alt: string };
  mobile?: { src: string; alt: string } | null;
  /** hero: carrega na hora (acima da dobra); cases: lazy */
  eager?: boolean;
  sizes: string;
  className?: string;
}

/**
 * Notebook + celular desenhados em CSS em volta de prints reais.
 * Sem 3D e sem imagem de moldura: o peso é só o dos prints (AVIF/WebP).
 */
export function DeviceMockup({ desktop, mobile, eager = false, sizes, className }: DeviceMockupProps) {
  const loading = eager ? "eager" : "lazy";
  return (
    <div className={clsx("relative", mobile && "pb-[9%] pr-[7%]", className)}>
      {/* notebook */}
      <div className="rounded-[clamp(0.6rem,1.4vw,1.1rem)] border border-white/15 bg-[#161616] p-[1.4%] shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(0.3rem,0.8vw,0.6rem)] bg-[#0f0f0f]">
          <Image
            src={desktop.src}
            alt={desktop.alt}
            fill
            sizes={sizes}
            loading={loading}
            fetchPriority={eager ? "high" : "auto"}
            // prints mais largos que 16:10 (sistemas) cortam pela direita: menu lateral fica visível
            className="object-cover object-left-top"
          />
        </div>
      </div>
      <div
        className="mx-[-4%] h-[clamp(0.5rem,1.2vw,0.9rem)] rounded-b-[1rem] bg-gradient-to-b from-[#2b2b2b] to-[#121212]"
        aria-hidden="true"
      />

      {/* celular sobreposto no canto */}
      {mobile && (
        <div className="absolute bottom-0 right-0 w-[27%] rounded-[clamp(0.9rem,2.2vw,1.6rem)] border-[clamp(3px,0.5vw,5px)] border-[#1d1d1d] bg-black shadow-[0_30px_80px_-20px_rgb(0_0_0/0.95)]">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[clamp(0.6rem,1.6vw,1.2rem)]">
            <Image
              src={mobile.src}
              alt={mobile.alt}
              fill
              sizes="(min-width: 1024px) 12vw, 28vw"
              loading={loading}
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
