"use client";

import type { Route } from "next";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

// ═══════════════════════════════════════════════════════════════════════════
//  Consentimento de cookies (LGPD) + carga do GA4 / Meta Pixel.
//  Só existe se houver ID configurado (NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_META_PIXEL_ID).
//  Nada é carregado antes do "Aceitar". "Aceitar" e "Recusar" têm o mesmo peso.
// ═══════════════════════════════════════════════════════════════════════════

type Choice = "granted" | "denied";

const STORAGE_KEY = "sales-consent";
const CHANGE_EVENT = "sales:consent-change";
const OPEN_EVENT = "sales:consent-open";

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function writeChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // armazenamento bloqueado: a escolha vale só para esta visita
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// ── Carga dos scripts (idempotente) ──

let loaded = false;

function injectScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadTrackers(gaId?: string, pixelId?: string) {
  if (loaded) return;
  loaded = true;

  if (gaId) {
    window.dataLayer = window.dataLayer ?? [];
    // gtag precisa empilhar o objeto `arguments`, não um array
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }

  if (pixelId) {
    // stub oficial do Meta Pixel: enfileira chamadas até o fbevents.js chegar
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    } as NonNullable<Window["fbq"]>;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    injectScript("https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", pixelId);
    fbq("track", "PageView");
  }
}

interface ConsentProps {
  gaId?: string;
  pixelId?: string;
  privacyHref: string;
  labels: { text: string; accept: string; reject: string; privacy: string };
}

export function Consent({ gaId, pixelId, privacyHref, labels }: ConsentProps) {
  // "pending" no servidor e na hidratação: o banner nunca pisca no HTML estático
  const choice = useSyncExternalStore<Choice | null | "pending">(subscribe, readChoice, () => "pending");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    if (choice === "granted") loadTrackers(gaId, pixelId);
  }, [choice, gaId, pixelId]);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const decide = (next: Choice) => {
    const revoked = choice === "granted" && next === "denied";
    writeChoice(next);
    setReopened(false);
    // scripts de terceiros não se descarregam: recarrega sem eles
    if (revoked) window.location.reload();
  };

  if (choice === "pending" || (choice !== null && !reopened)) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={labels.privacy}
      className="fixed inset-x-3 bottom-3 z-[200] flex flex-col gap-4 rounded-2xl border border-white/20 bg-[#111] p-5 shadow-[0_20px_60px_-10px_rgb(0_0_0/0.9)] md:inset-x-auto md:left-6 md:max-w-md"
    >
      <p className="text-base leading-relaxed text-white/85">
        {labels.text}{" "}
        <Link href={privacyHref as Route} className="text-white underline underline-offset-4">
          {labels.privacy}
        </Link>
      </p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => decide("denied")}
          className="min-h-12 rounded-full border border-white/35 font-display text-base font-medium text-white hover:border-white"
        >
          {labels.reject}
        </button>
        <button
          type="button"
          onClick={() => decide("granted")}
          className="min-h-12 rounded-full border border-white/35 font-display text-base font-medium text-white hover:border-white"
        >
          {labels.accept}
        </button>
      </div>
    </div>
  );
}

/** Link do rodapé que reabre o banner. */
export function CookiePreferencesButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="inline-flex min-h-12 items-center text-white/75 underline-offset-4 hover:text-white hover:underline"
    >
      {label}
    </button>
  );
}
