import clsx from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { WhatsappIcon } from "../ui/icons";

// ── Primitivos da página de vendas (server components, zero JS) ──

/** Âncora do formulário de orçamento: todo CTA principal leva até ele. */
export const QUOTE_ID = "orcamento";
export const QUOTE_HREF = `#${QUOTE_ID}`;

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Seção com h2 ligado por aria-labelledby e cabeçalho editorial. */
export function Section({ id, eyebrow, title, intro, children, className }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={clsx("container-editorial py-20 md:py-32", className)}>
      <div className="sales-reveal flex max-w-3xl flex-col gap-5">
        <p className="label flex items-center gap-3 text-white/65">
          <span className="h-px w-8 bg-white/30" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={titleId} className="display text-[clamp(2.1rem,6vw,4.75rem)] text-balance text-white">
          {title}
        </h2>
        {intro}
      </div>
      {children}
    </section>
  );
}

type Variant = "primary" | "outline" | "ghost";

const VARIANTS: Record<Variant, string> = {
  // vermelho reservado para a ação principal (persona §3 + instrucoes §2)
  primary: "bg-accent text-background hover:brightness-110",
  outline: "border border-white/35 text-white hover:border-white hover:bg-white/[0.06]",
  ghost: "text-white/85 underline-offset-4 hover:text-white hover:underline",
};

interface ButtonLinkProps extends ComponentPropsWithoutRef<"a"> {
  variant?: Variant;
  icon?: ReactNode;
}

/** Botão-link com alvo de toque ≥ 56px. Atributos data-track-* alimentam o rastreamento. */
export function ButtonLink({ variant = "primary", icon, className, children, ...props }: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={clsx(
        "inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-center font-display text-base font-medium tracking-tight transition-[background-color,border-color,filter,transform] duration-300 active:scale-[0.98]",
        variant !== "ghost" && "py-3",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      {icon}
    </a>
  );
}

interface WhatsAppButtonProps extends Omit<ButtonLinkProps, "href" | "icon"> {
  /** link de buildWhatsAppLink; null = número não configurado → nada renderiza */
  href: string | null;
  context: string;
}

export function WhatsAppButton({ href, context, variant = "outline", children, ...props }: WhatsAppButtonProps) {
  if (!href) return null;
  return (
    <ButtonLink
      {...props}
      href={href}
      variant={variant}
      target="_blank"
      rel="noopener"
      data-track="whatsapp_click"
      data-track-context={context}
      data-wa=""
    >
      <WhatsappIcon className="size-5 shrink-0" />
      {children}
    </ButtonLink>
  );
}
