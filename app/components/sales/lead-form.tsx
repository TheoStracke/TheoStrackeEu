"use client";

import clsx from "clsx";
import { ArrowLeft, ArrowRight, Mail, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { DeadlineId, NeedId, PackageId, SalesCopy } from "@/content/sites";
import type { Locale } from "@/lib/i18n";
import { describeAttribution, track } from "@/lib/sales/analytics";
import { fill, whatsappUrl } from "@/lib/sales/format";
import { WhatsappIcon } from "../ui/icons";

// ═══════════════════════════════════════════════════════════════════════════
//  Formulário de orçamento em 2 etapas.
//  Sem backend de e-mail: o pedido vira uma mensagem pronta que abre no
//  WhatsApp (se o número estiver configurado) ou no e-mail do visitante.
//  Se o app não abrir, o texto fica na tela para copiar: o lead nunca se perde.
// ═══════════════════════════════════════════════════════════════════════════

interface LeadFormProps {
  lang: Locale;
  t: SalesCopy["form"];
  packageNames: Record<PackageId, string>;
  /** rótulos das faixas de investimento, já formatados em reais */
  budgetOptions: string[];
  /** " em até 24h úteis" ou "" */
  responseIn: string;
  whatsappNumber: string | null;
  email: string;
}

interface LeadData {
  name: string;
  phone: string;
  need: NeedId | "";
  packageId: PackageId | null;
  business: string;
  hasSite: "yes" | "no" | "";
  siteUrl: string;
  deadline: DeadlineId | "";
  budget: string;
  message: string;
  consent: boolean;
}

type Field = "name" | "phone" | "need" | "siteUrl" | "consent";
type Status = { kind: "editing" } | { kind: "sent"; href: string; text: string; blocked: boolean };

const INITIAL: LeadData = {
  name: "",
  phone: "",
  need: "",
  packageId: null,
  business: "",
  hasSite: "",
  siteUrl: "",
  deadline: "",
  budget: "",
  message: "",
  consent: false,
};

const PACKAGE_NEED: Record<PackageId, NeedId> = { landing: "landing", site: "site", custom: "system" };
const URL_PATTERN = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/i;

/** Máscara BR: (48) 99999-9999 ou (48) 3333-3333. */
function maskPhoneBR(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const inputClass =
  "min-h-14 w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 text-base text-white placeholder:text-white/45 transition-colors duration-300 hover:border-white/40 focus:border-white focus:outline-none aria-[invalid=true]:border-accent";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-[#ff8a8a]">
      {message}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: ReactNode; optional?: string }) {
  return (
    <label htmlFor={htmlFor} className="text-base font-medium text-white">
      {children}
      {optional && <span className="ml-2 text-sm font-normal text-white/60">({optional})</span>}
    </label>
  );
}

/** Grupo de opções em pílulas (radio nativo: teclado e leitor de tela de graça). */
function Choices<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  errorId,
  optional,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string }[];
  value: T | "";
  onChange: (value: T) => void;
  error?: string;
  errorId?: string;
  optional?: string;
}) {
  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={error ? errorId : undefined}>
      <legend className="mb-3 text-base font-medium text-white">
        {legend}
        {optional && <span className="ml-2 text-sm font-normal text-white/60">({optional})</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={clsx(
              "flex min-h-12 cursor-pointer items-center rounded-full border px-5 text-base transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
              value === option.value
                ? "border-white bg-white text-background"
                : "border-white/25 text-white/90 hover:border-white/60",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
      {errorId && <FieldError id={errorId} message={error} />}
    </fieldset>
  );
}

export function LeadForm({ lang, t, packageNames, budgetOptions, responseIn, whatsappNumber, email }: LeadFormProps) {
  const uid = useId();
  const ids = (field: string) => `${uid}-${field}`;
  const [data, setData] = useState<LeadData>(INITIAL);
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "editing" });
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const navigated = useRef(false);
  const isBR = lang === "pt";
  const channel = whatsappNumber ? "whatsapp" : "email";

  const update = <K extends keyof LeadData>(key: K, value: LeadData[K]) => {
    setData((current) => ({ ...current, [key]: value }));
    setErrors((current) => (key in current ? { ...current, [key]: undefined } : current));
  };

  // Pacotes e segmentos clicados em outras seções pré-preenchem o formulário
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-prefill-package], [data-prefill-segment]",
      );
      if (!trigger) return;
      const pkg = trigger.dataset.prefillPackage as PackageId | undefined;
      const segment = trigger.dataset.prefillSegment;
      setData((current) => ({
        ...current,
        ...(pkg && { packageId: pkg, need: PACKAGE_NEED[pkg] }),
        ...(segment && { business: segment }),
      }));
      setStatus({ kind: "editing" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Troca de etapa/estado: leva o foco ao título (leitor de tela anuncia a etapa)
  useEffect(() => {
    if (!navigated.current) return;
    headingRef.current?.focus();
  }, [step, status.kind]);

  const focusFirstError = (next: Partial<Record<Field, string>>) => {
    const first = (Object.keys(next) as Field[]).find((key) => next[key]);
    if (!first) return;
    formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
  };

  const validateStep1 = () => {
    const digits = data.phone.replace(/\D/g, "");
    const phoneOk = isBR ? digits.length === 10 || digits.length === 11 : digits.length >= 8 && digits.length <= 15;
    const next: Partial<Record<Field, string>> = {
      name: data.name.trim() ? undefined : t.errors.name,
      phone: phoneOk ? undefined : t.errors.phone,
      need: data.need ? undefined : t.errors.need,
    };
    setErrors(next);
    focusFirstError(next);
    return !next.name && !next.phone && !next.need;
  };

  const validateStep2 = () => {
    const url = data.siteUrl.trim();
    const next: Partial<Record<Field, string>> = {
      siteUrl: data.hasSite === "yes" && url && !URL_PATTERN.test(url) ? t.errors.url : undefined,
      consent: data.consent ? undefined : t.errors.consent,
    };
    setErrors(next);
    focusFirstError(next);
    return !next.siteUrl && !next.consent;
  };

  const summary = () => {
    const s = t.summary;
    const source = describeAttribution();
    const fields = [
      `${s.name}: ${data.name.trim()}`,
      `${s.phone}: ${data.phone}`,
      data.need && `${s.need}: ${t.needs[data.need]}`,
      data.packageId && `${s.package}: ${packageNames[data.packageId]}`,
      data.business.trim() && `${s.business}: ${data.business.trim()}`,
      data.hasSite === "yes" && data.siteUrl.trim() && `${s.site}: ${data.siteUrl.trim()} (${s.audit})`,
      data.deadline && `${s.deadline}: ${t.deadlines[data.deadline]}`,
      data.budget && `${s.budget}: ${data.budget}`,
      data.message.trim() && `${s.message}: ${data.message.trim()}`,
      source && `${s.source}: ${source}`,
    ];
    return [s.intro, "", ...fields.filter(Boolean)].join("\n");
  };

  const onFirstInteraction = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { package: data.packageId ?? "" });
  };

  const next = () => {
    if (!validateStep1()) return;
    track("form_step_complete", { step: 1 });
    navigated.current = true;
    setStep(2);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onFirstInteraction();
    if (step === 1) return next();
    if (!validateStep2()) return;
    track("form_step_complete", { step: 2 });

    const text = summary();
    const base = { channel, package: data.packageId ?? "", need: data.need };
    navigated.current = true;

    if (whatsappNumber) {
      const href = whatsappUrl(whatsappNumber, text);
      const opened = window.open(href, "_blank");
      if (opened) opened.opener = null;
      track(opened ? "form_submit_success" : "form_submit_error", { ...base, reason: opened ? "" : "popup_blocked" });
      setStatus({ kind: "sent", href, text, blocked: !opened });
      return;
    }

    const href = `mailto:${email}?subject=${encodeURIComponent(t.summary.emailSubject)}&body=${encodeURIComponent(text)}`;
    window.location.href = href;
    track("form_submit_success", base);
    setStatus({ kind: "sent", href, text, blocked: false });
  };

  // ── Pedido enviado ──
  if (status.kind === "sent") {
    return (
      <div className="flex flex-col gap-6 rounded-[1.75rem] border border-white/20 bg-white/[0.04] p-6 md:p-10" role="status">
        <h3 ref={headingRef} tabIndex={-1} className="display text-4xl text-white focus:outline-none">
          {t.successTitle}
        </h3>
        {status.blocked ? (
          <p className="text-base leading-relaxed text-white/85">{t.sendError}</p>
        ) : (
          <p className="text-lg leading-relaxed text-white/85">
            {fill(channel === "whatsapp" ? t.successWhatsapp : t.successEmail, { response: responseIn })}
          </p>
        )}
        <a
          href={status.href}
          target={channel === "whatsapp" ? "_blank" : undefined}
          rel="noopener"
          className="inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-accent px-7 font-display text-base font-medium text-background hover:brightness-110"
        >
          {channel === "whatsapp" ? <WhatsappIcon className="size-5" /> : <Mail className="size-5" aria-hidden="true" />}
          {channel === "whatsapp" ? t.reopenWhatsapp : t.reopenEmail}
        </a>
        {channel === "email" && (
          <p className="text-base leading-relaxed text-white/75">{fill(t.emailFallback, { email })}</p>
        )}
        <textarea
          readOnly
          value={status.text}
          rows={8}
          aria-label={t.summary.intro}
          onFocus={(event) => event.currentTarget.select()}
          className={clsx(inputClass, "py-3 font-mono text-sm leading-relaxed", !status.blocked && channel === "whatsapp" && "hidden")}
        />
        <button
          type="button"
          onClick={() => {
            setStatus({ kind: "editing" });
            setStep(1);
          }}
          className="w-fit text-base text-white/80 underline underline-offset-4 hover:text-white"
        >
          {t.restart}
        </button>
      </div>
    );
  }

  const budgetChoices = [...budgetOptions, t.budgetUnsure].map((label) => ({ value: label, label }));

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      onFocusCapture={onFirstInteraction}
      className="flex flex-col gap-8 rounded-[1.75rem] border border-white/20 bg-white/[0.03] p-6 md:p-10"
    >
      {/* progresso */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h3 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-medium tracking-tight text-white focus:outline-none">
            {step === 1 ? t.step1 : t.step2}
          </h3>
          <span className="text-sm text-white/65">{fill(t.progress, { step })}</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          <div
            className="h-full rounded-full bg-white transition-[width] duration-500 ease-expo"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>
      </div>

      {data.packageId && (
        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/20 px-4 py-2">
          <span className="text-base text-white">
            <span className="text-white/65">{t.package}: </span>
            {packageNames[data.packageId]}
          </span>
          <button
            type="button"
            onClick={() => update("packageId", null)}
            aria-label={t.removePackage}
            className="flex size-12 items-center justify-center rounded-full text-white/70 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}

      {step === 1 ? (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor={ids("name")}>{t.name}</Label>
            <input
              id={ids("name")}
              data-field="name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder={t.namePlaceholder}
              value={data.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? ids("name-error") : undefined}
              className={inputClass}
            />
            <FieldError id={ids("name-error")} message={errors.name} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={ids("phone")}>{t.phone}</Label>
            <input
              id={ids("phone")}
              data-field="phone"
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={t.phonePlaceholder}
              value={data.phone}
              onChange={(event) => update("phone", isBR ? maskPhoneBR(event.target.value) : event.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? ids("phone-error") : undefined}
              className={inputClass}
            />
            <FieldError id={ids("phone-error")} message={errors.phone} />
          </div>

          <div data-field="need" tabIndex={-1} className="focus:outline-none">
            <Choices<NeedId>
              name="need"
              legend={t.need}
              options={(Object.keys(t.needs) as NeedId[]).map((value) => ({ value, label: t.needs[value] }))}
              value={data.need}
              onChange={(value) => update("need", value)}
              error={errors.need}
              errorId={ids("need-error")}
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 font-display text-base font-medium text-background transition-[filter] hover:brightness-110"
          >
            {t.next}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor={ids("business")} optional={t.optional}>
              {t.business}
            </Label>
            <input
              id={ids("business")}
              type="text"
              name="business"
              autoComplete="organization-title"
              placeholder={t.businessPlaceholder}
              value={data.business}
              onChange={(event) => update("business", event.target.value)}
              className={inputClass}
            />
          </div>

          <Choices<"yes" | "no">
            name="hasSite"
            legend={t.hasSite}
            optional={t.optional}
            options={[
              { value: "yes", label: t.yes },
              { value: "no", label: t.no },
            ]}
            value={data.hasSite}
            onChange={(value) => update("hasSite", value)}
          />

          {data.hasSite === "yes" && (
            <div className="flex flex-col gap-2">
              <Label htmlFor={ids("siteUrl")}>{t.siteUrl}</Label>
              <input
                id={ids("siteUrl")}
                data-field="siteUrl"
                type="url"
                name="siteUrl"
                inputMode="url"
                autoComplete="url"
                placeholder={t.siteUrlPlaceholder}
                value={data.siteUrl}
                onChange={(event) => update("siteUrl", event.target.value)}
                aria-invalid={!!errors.siteUrl}
                aria-describedby={clsx(ids("siteUrl-hint"), errors.siteUrl && ids("siteUrl-error"))}
                className={inputClass}
              />
              <p id={ids("siteUrl-hint")} className="text-sm text-white/70">
                {t.siteUrlHint}
              </p>
              <FieldError id={ids("siteUrl-error")} message={errors.siteUrl} />
            </div>
          )}

          <Choices<DeadlineId>
            name="deadline"
            legend={t.deadline}
            optional={t.optional}
            options={(Object.keys(t.deadlines) as DeadlineId[]).map((value) => ({ value, label: t.deadlines[value] }))}
            value={data.deadline}
            onChange={(value) => update("deadline", value)}
          />

          <Choices<string>
            name="budget"
            legend={t.budget}
            optional={t.optional}
            options={budgetChoices}
            value={data.budget}
            onChange={(value) => update("budget", value)}
          />

          <div className="flex flex-col gap-2">
            <Label htmlFor={ids("message")} optional={t.optional}>
              {t.message}
            </Label>
            <textarea
              id={ids("message")}
              name="message"
              rows={4}
              placeholder={t.messagePlaceholder}
              value={data.message}
              onChange={(event) => update("message", event.target.value)}
              className={clsx(inputClass, "py-3")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="flex cursor-pointer items-start gap-3 text-base text-white/85">
              <input
                type="checkbox"
                data-field="consent"
                checked={data.consent}
                onChange={(event) => update("consent", event.target.checked)}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? ids("consent-error") : undefined}
                className="mt-0.5 size-6 shrink-0 accent-white"
              />
              <span>
                {t.consent}{" "}
                <Link href={`/${lang}/privacidade` as Route} className="text-white underline underline-offset-4">
                  {t.privacy}
                </Link>
                .
              </span>
            </label>
            <FieldError id={ids("consent-error")} message={errors.consent} />
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                navigated.current = true;
                setStep(1);
              }}
              className="inline-flex min-h-12 items-center gap-2 text-base text-white/80 hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t.back}
            </button>
            <button
              type="submit"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-7 font-display text-base font-medium text-background transition-[filter] hover:brightness-110"
            >
              {channel === "whatsapp" ? <WhatsappIcon className="size-5" /> : <Mail className="size-5" aria-hidden="true" />}
              {channel === "whatsapp" ? t.submitWhatsapp : t.submitEmail}
            </button>
          </div>
        </>
      )}
    </form>
  );
}
