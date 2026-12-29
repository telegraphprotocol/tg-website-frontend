"use client";

import Script from "next/script";
import { FormEvent, useEffect, useRef, useState, useTransition } from "react";
import { useRedesignTheme } from "@/components/landing/redesign/theme-context";
import { submitApplication } from "./actions";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: { sitekey: string; theme: "light" | "dark" }) => string;
      reset: (id: string) => void;
      remove: (id: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const field =
  "w-full rounded-sm border border-[var(--tg-line-strong)] bg-transparent px-3 py-2.5 text-[15px] text-[var(--tg-fg)] outline-none focus:border-[var(--tg-fg)]";
const label = "flex flex-col gap-2 text-[13px] text-[var(--tg-fg-dim)]";

export function ApplicationForm({ slug }: { slug: string }) {
  const captcha = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();
  const [ready, setReady] = useState(false);
  const { theme } = useRedesignTheme();

  useEffect(() => {
    if (!siteKey || !ready || sent || !captcha.current || !window.turnstile) return;
    const id = window.turnstile.render(captcha.current, { sitekey: siteKey, theme });
    widgetId.current = id;
    return () => window.turnstile?.remove(id);
  }, [ready, sent, theme]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setError("");
    startTransition(async () => {
      const result = await submitApplication(slug, data).catch(() => ({
        error: "Something went wrong. Please try again.",
      }));
      if (!result.error) {
        // X conversion event for the DevRel job ad.
        if (slug === "developer-relations-lead") window.twq?.("event", "tw-rcv9y-ronmt", {});
        return setSent(true);
      }
      setError(result.error);
      // A Turnstile token can only be used once.
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    });
  }

  if (sent) {
    return (
      <p role="status" className="m-0 mt-8 text-[16px] text-[var(--tg-fg)]">
        Application received. We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 flex max-w-[640px] flex-col gap-5">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <label className={label}>
        Name
        <input className={field} name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label className={label}>
        Email
        <input className={field} name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className={label}>
        LinkedIn, GitHub or portfolio link
        <input className={field} name="link" type="url" required maxLength={300} placeholder="https://" />
      </label>
      <label className={label}>
        About you, what you&apos;ve built, and who you&apos;d reach out to first
        <textarea className={field} name="message" required maxLength={5000} rows={8} />
      </label>
      <div ref={captcha} />
      {error && (
        <p role="alert" className="m-0 text-[14px] text-red-500">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-fit cursor-pointer items-center rounded-sm border border-[var(--tg-fg)] bg-[var(--tg-fg)] px-5 text-[14px] font-semibold text-[var(--tg-bg)] transition-opacity hover:opacity-85 disabled:cursor-default disabled:opacity-50"
      >
        {pending ? "Sending..." : "Submit application"}
      </button>
    </form>
  );
}
