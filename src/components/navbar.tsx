"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Coins,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by the temporarily hidden Token Report link
  FileBarChart,
  FileText,
  Lightbulb,
  Mail,
  Menu,
  Moon,
  Newspaper,
  Sun,
  X,
} from "lucide-react";
import { FaDiscord, FaXTwitter } from "react-icons/fa6";
import { CtaButton } from "./landing/cta-button";
import { GuideNavLinkMenu, GuideNavLinkOverlay } from "./guide-nav-link";
import { TalkToTeamLink } from "./talk-to-team-link";
import { THEMED_PATHS, useRedesignTheme } from "./landing/redesign/theme-context";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by the temporarily hidden Token Report link
const MACHINA_REPORT_URL = "/Machina_Token_Price_Scenarios_v66.pdf";
const MACHINA_COINGECKO_URL = "https://www.coingecko.com/en/coins/machina-2";
const WHITEPAPER_URL = "/whitepaper";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- used by the temporarily hidden Token Report link
const tokenReportBtnMobileClass =
  "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-sm border border-amber-500/80 bg-amber-500/10 px-2 py-[9px] text-[11px] font-semibold uppercase tracking-[0.04em] text-amber-400 no-underline transition-colors hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isThemed = THEMED_PATHS.includes(pathname);
  const { theme, setTheme } = useRedesignTheme();

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [moreOpen]);

  const close = () => setOpen(false);
  const isLight = isThemed && theme === "light";
  const chipTone = isLight
    ? "bg-black/[0.05] text-[#101012] hover:bg-black/[0.09]"
    : "bg-[#1a1a1a] text-[#e9e9e9] hover:bg-[#222]";

  return (
    <header
      style={
        isLight
          ? ({
              "--tg-fg": "#101012",
              "--tg-fg-dim": "#45454b",
              "--tg-line": "#c6c6cc",
              "--tg-line-strong": "#8c8c96",
            } as React.CSSProperties)
          : undefined
      }
      className={`sticky top-0 z-50 flex h-[72px] items-center border-b border-[var(--tg-line)] backdrop-blur-md ${
        isLight
          ? "bg-white/70 supports-[backdrop-filter]:bg-white/75"
          : "bg-[#010101]/50 supports-[backdrop-filter]:bg-[#010101]/55"
      }`}
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-3 px-4 sm:px-6 md:px-10">
        <Link
          href="/"
          aria-label="Telegraph home"
          className="flex min-w-0 shrink items-center gap-2.5 text-[17px] font-medium text-[var(--tg-fg)] no-underline"
        >
          <Image
            src="/t-logo.png"
            alt="Telegraph"
            width={28}
            height={28}
            className="h-5 w-auto [[data-tg-theme='light']_&]:invert"
          />
          <span className="font-medium hidden md:block">Telegraph</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-3">
          {isThemed ? (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm transition-colors ${chipTone}`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden />
              ) : (
                <Moon className="h-4 w-4" aria-hidden />
              )}
            </button>
          ) : null}
          {/* Temporarily hidden — Token Report
          <Link
            href={MACHINA_REPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-sm border border-amber-500/80 bg-amber-500/10 px-[17px] py-[10px] text-[14px] font-semibold leading-none text-amber-400 no-underline transition-all hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300"
          >
            <FileBarChart className="h-4 w-4" aria-hidden />
            <span>Token Report</span>
          </Link>
          */}
          <CtaButton
            href="https://anjoman.ai"
            target="_blank"
            className={`h-10 border border-black/10 ${isLight ? "!bg-[#101012] !text-white hover:!bg-black" : "hover:!bg-neutral-300"}`}
          >
            <span className="font-semibold">Start now</span>
          </CtaButton>

          <TalkToTeamLink
            className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-sm border border-[var(--tg-fg)] px-[18px] text-[14px] font-semibold leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-fg)]/10`}
          >
            <Mail className="h-4 w-4" aria-hidden />
            <span>Talk to the team</span>
          </TalkToTeamLink>

          <Link
            href="/why"
            className={`inline-flex h-10 items-center gap-2 rounded-sm px-[18px] text-[14px] font-medium leading-none no-underline transition-colors ${chipTone}`}
          >
            <Lightbulb className="h-4 w-4 opacity-80" aria-hidden />
            <span>Why?</span>
          </Link>

          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              className={`inline-flex h-10 items-center gap-1.5 rounded-sm px-[18px] text-[14px] font-medium leading-none transition-colors ${chipTone}`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-4 w-4 opacity-70 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
                aria-hidden
              />
            </button>

            <div
              role="menu"
              className={`absolute right-0 top-[calc(100%+8px)] w-64 rounded-sm border border-[var(--tg-line)] p-2 shadow-xl transition-all ${
                isLight ? "bg-white" : "bg-[#0a0a0a]"
              } ${
                moreOpen
                  ? "pointer-events-auto opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 -translate-y-1"
              }`}
            >
              <GuideNavLinkMenu
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-[14px] font-medium text-[var(--tg-fg)] no-underline transition-colors ${isLight ? "hover:bg-black/5" : "hover:bg-[#1a1a1a]"}`}
              />
              <Link
                href={WHITEPAPER_URL}
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-[14px] font-medium text-[var(--tg-fg)] no-underline transition-colors ${isLight ? "hover:bg-black/5" : "hover:bg-[#1a1a1a]"}`}
              >
                <FileText className="h-4 w-4 opacity-80" aria-hidden />
                <span>Whitepaper</span>
              </Link>
              <Link
                href="/earn"
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-[14px] font-medium text-[var(--tg-fg)] no-underline transition-colors ${isLight ? "hover:bg-black/5" : "hover:bg-[#1a1a1a]"}`}
              >
                <Coins className="h-4 w-4 opacity-80" aria-hidden />
                <span>Earn</span>
              </Link>
              <Link
                href="/media"
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3 py-2.5 text-[14px] font-medium text-[var(--tg-fg)] no-underline transition-colors ${isLight ? "hover:bg-black/5" : "hover:bg-[#1a1a1a]"}`}
              >
                <Newspaper className="h-4 w-4 opacity-80" aria-hidden />
                <span>Media</span>
              </Link>

              <span
                aria-hidden
                className="my-2 block h-px w-full bg-[var(--tg-line)]"
              />

              <div className="flex items-center gap-2 px-1">
                <Link
                  href="https://x.com/Telegraphprotoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegraph on X"
                  onClick={() => setMoreOpen(false)}
                  className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
                >
                  <FaXTwitter className="h-5 w-5" aria-hidden />
                </Link>
                <Link
                  href="https://discord.gg/telegraphprotocol"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegraph on Discord"
                  onClick={() => setMoreOpen(false)}
                  className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
                >
                  <FaDiscord className="h-5 w-5 opacity-90" aria-hidden />
                </Link>
                <Link
                  href={MACHINA_COINGECKO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MACHINA Token on CoinGecko"
                  onClick={() => setMoreOpen(false)}
                  className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
                >
                  <Image
                    src="/coingecko-white.46524c06.png"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 opacity-90 [[data-tg-theme='light']_&]:invert"
                    aria-hidden
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile actions */}
        <div className="md:hidden flex shrink-0 items-center gap-2">
          {isThemed ? (
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className={`inline-flex shrink-0 items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden />
              )}
            </button>
          ) : null}
          {/* Temporarily hidden — Token Report
          <Link
            href={MACHINA_REPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MACHINA Token Report"
            className={tokenReportBtnMobileClass}
          >
            <FileBarChart className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>Report</span>
          </Link>
          */}
          <Link
            href="https://anjoman.ai"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Start now"
            className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-sm border border-black/10 px-2 py-[9px] text-[11px] font-semibold uppercase tracking-[0.04em] no-underline transition-colors ${isLight ? "bg-[#101012] text-white hover:bg-black" : "bg-[#f2f2f2] text-black hover:bg-neutral-300"}`}
          >
            <span>Start now</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="tg-mobile-nav"
            className={`inline-flex shrink-0 items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Menu className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <div
        id="tg-mobile-nav"
        className={`md:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 transition-opacity duration-200 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div
          onClick={close}
          className={`absolute inset-0 backdrop-blur-sm ${isLight ? "bg-black/20" : "bg-black/60"}`}
        />
        <nav
          style={
            isLight
              ? ({
                  "--tg-fg": "#101012",
                  "--tg-fg-dim": "#45454b",
                  "--tg-line": "#c6c6cc",
                  "--tg-line-strong": "#8c8c96",
                } as React.CSSProperties)
              : undefined
          }
          className={`relative mx-auto flex w-full flex-col gap-3 border-b border-[var(--tg-line)] px-6 py-6 ${isLight ? "bg-white" : "bg-[#010101]"}`}
        >
          {/* Temporarily hidden — Token Report
          <Link
            href={MACHINA_REPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="inline-flex items-center gap-3 rounded-sm border border-amber-500/80 bg-amber-500/10 px-4 py-3 text-[14px] font-semibold text-amber-400 no-underline transition-colors hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300"
          >
            <FileBarChart className="h-4 w-4" aria-hidden />
            <span>MACHINA: Token Report</span>
          </Link>
          */}

          <Link
            href="https://anjoman.ai"
            target="_blank"
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm border border-black/10 px-4 py-3 text-[14px] font-semibold no-underline transition-colors ${isLight ? "bg-[#101012] text-white hover:bg-black" : "bg-[#f2f2f2] text-black hover:bg-neutral-300"}`}
          >
            <span>Start now</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>

          <TalkToTeamLink
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm px-4 py-3 text-[14px] font-medium no-underline transition-colors ${chipTone}`}
          >
            <Mail className="h-4 w-4 opacity-80" aria-hidden />
            <span>Talk to the team</span>
          </TalkToTeamLink>

          <span
            aria-hidden
            className="my-1 block h-px w-full bg-[var(--tg-line)]"
          />

          <GuideNavLinkOverlay onClick={close} />

          <Link
            href={WHITEPAPER_URL}
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm px-4 py-3 text-[14px] font-medium no-underline transition-colors ${chipTone}`}
          >
            <FileText className="h-4 w-4 opacity-80" aria-hidden />
            <span>Whitepaper</span>
          </Link>

          <Link
            href="/why"
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm px-4 py-3 text-[14px] font-medium no-underline transition-colors ${chipTone}`}
          >
            <Lightbulb className="h-4 w-4 opacity-80" aria-hidden />
            <span>Why?</span>
          </Link>

          <Link
            href="/earn"
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm px-4 py-3 text-[14px] font-medium no-underline transition-colors ${chipTone}`}
          >
            <Coins className="h-4 w-4 opacity-80" aria-hidden />
            <span>Earn</span>
          </Link>

          <Link
            href="/media"
            onClick={close}
            className={`inline-flex items-center gap-3 rounded-sm px-4 py-3 text-[14px] font-medium no-underline transition-colors ${chipTone}`}
          >
            <Newspaper className="h-4 w-4 opacity-80" aria-hidden />
            <span>Media</span>
          </Link>

          <div className="flex items-center gap-3 pt-1">
            <Link
              href="https://x.com/Telegraphprotoc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegraph on X"
              onClick={close}
              className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
            >
              <FaXTwitter className="h-5 w-5" aria-hidden />
            </Link>
            <Link
              href="https://discord.gg/telegraphprotocol"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegraph on Discord"
              onClick={close}
              className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
            >
              <FaDiscord className="h-5 w-5 opacity-90" aria-hidden />
            </Link>
            <Link
              href={MACHINA_COINGECKO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MACHINA Token on CoinGecko"
              onClick={close}
              className={`inline-flex items-center justify-center rounded-sm p-[11px] transition-colors ${chipTone}`}
            >
              <Image
                src="/coingecko-white.46524c06.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 opacity-90 [[data-tg-theme='light']_&]:invert"
                aria-hidden
              />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
