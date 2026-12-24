"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { BUSINESS_NAME, PHONE, PHONE_HREF } from "@/config/site";
import { mainLinks, menuButton, whoWeHelp, type NavLink } from "@/content/compliance/navigation";
import { track } from "@/lib/analytics";

const isActive = (href: string, pathname: string) => pathname === href || pathname.startsWith(`${href}/`);

const barLink = `inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-sm font-medium xl:px-3 xl:text-[0.9375rem]`;
const calls = () => track("cta_call_phone", { location: "nav" });

/** "Who we help": a button that opens a short list. Escape or leaving it closes it. */
function OfficeMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = whoWeHelp.some((l) => isActive(l.href, pathname));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <div
      ref={boxRef}
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="office-menu"
        onClick={() => setOpen((v) => !v)}
        className={`${barLink} gap-1 ${active || open ? "text-copper-bright" : "text-warm hover:text-copper-bright"}`}
      >
        Who we help
        <ChevronDown size={16} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      <ul
        id="office-menu"
        hidden={!open}
        className="absolute left-0 top-full w-56 rounded-md border border-hairline bg-ink-0 py-2 shadow-lg shadow-black/10"
      >
        {whoWeHelp.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href, pathname) ? "page" : undefined}
              className={`flex min-h-11 items-center px-4 text-[0.9375rem] font-medium hover:bg-ink-1 focus-visible:-outline-offset-2 ${
                isActive(l.href, pathname) ? "text-copper-bright" : "text-warm"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const button = menuButton(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the phone menu is open: hold the page still, close on Escape, and
  // keep the Tab key inside the header, since the menu covers the page.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const stops = [...headerRef.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
        (el) => el.offsetParent !== null,
      );
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    // The menu button is gone on wide screens, so the menu must close with it.
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const drawerLink = (l: NavLink) => (
    <li key={l.href}>
      <Link
        href={l.href}
        onClick={() => setOpen(false)}
        aria-current={isActive(l.href, pathname) ? "page" : undefined}
        className={`flex min-h-12 items-center rounded-md text-lg font-medium ${
          isActive(l.href, pathname) ? "text-copper-bright" : "text-warm"
        }`}
      >
        {l.label}
      </Link>
    </li>
  );

  return (
    <header
      ref={headerRef}
      data-site-header
      className="fixed inset-x-0 top-0 z-50 border-b border-hairline bg-ink-0 font-[family-name:var(--font-heading)] text-warm"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" aria-label={`${BUSINESS_NAME}, home`} className={`flex min-h-11 shrink-0 items-center gap-2 rounded-md`}>
          <Image src="/logos/logo-icon.png" alt="" width={32} height={32} priority className="h-8 w-8 rounded-md" />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight">
            Copper Bay <span className="text-copper-bright">Tech</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {/* A list of one isn't worth a menu. */}
          {whoWeHelp.length > 1 && <OfficeMenu pathname={pathname} />}
          {[...(whoWeHelp.length > 1 ? [] : whoWeHelp), ...mainLinks].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href, pathname) ? "page" : undefined}
              className={`${barLink} ${isActive(l.href, pathname) ? "text-copper-bright" : "text-warm hover:text-copper-bright"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <a
            href={PHONE_HREF}
            onClick={calls}
            aria-label={`Call ${PHONE}`}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-[0.9375rem] font-semibold tabular-nums hover:text-copper-bright`}
          >
            <Phone size={18} aria-hidden="true" className="text-copper-bright sm:hidden" />
            <span className="hidden sm:inline">{PHONE}</span>
          </a>
          <Link
            href={button.href}
            onClick={() => track(button.event, { location: "nav" })}
            className={`hidden min-h-11 items-center whitespace-nowrap rounded-md bg-copper px-4 text-[0.9375rem] font-semibold hover:bg-copper-bright sm:inline-flex`}
          >
            {button.label}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-md lg:hidden`}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-ink-0 px-5 pb-28 pt-5 sm:px-8 lg:hidden"
      >
        <Link
          href={button.href}
          onClick={() => {
            track(button.event, { location: "nav" });
            setOpen(false);
          }}
          className={`flex min-h-12 items-center justify-center rounded-md bg-copper text-base font-semibold`}
        >
          {button.label}
        </Link>
        <a
          href={PHONE_HREF}
          onClick={calls}
          className={`mt-3 flex min-h-12 items-center justify-center rounded-md border border-zinc-500 text-base font-semibold tabular-nums`}
        >
          Call {PHONE}
        </a>
        <p id="mobile-offices" className="mt-7 text-sm font-medium text-warm-3">Who we help</p>
        <ul aria-labelledby="mobile-offices" className="mt-1 grid grid-cols-2 gap-x-4">{whoWeHelp.map(drawerLink)}</ul>
        <ul className="mt-4 border-t border-hairline pt-3">{mainLinks.map(drawerLink)}</ul>
      </nav>
    </header>
  );
}
