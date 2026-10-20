"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { bookingMessage, business, siteConfig, type NavItem, type NavLink } from "@/config/site";
import { formatPhone, phoneUrl, whatsappUrl } from "@/lib/links";

const nav: readonly NavItem[] = siteConfig.nav;

function externalProps(link: NavLink) {
  return link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

function Logo({ className }: { className: string }) {
  return (
    <Link href="/" aria-label={`${business.name}, naar home`} className="shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element -- statische export, vaste afmetingen */}
      <img src="/brand/rw-logo-gold-480.png" alt="" width={480} height={318} className={className} />
    </Link>
  );
}

function Chevron() {
  return (
    <svg className="chevron transition-transform duration-200" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/* ---------- Desktop: dropdowns (disclosure-patroon) ---------- */
function DesktopNav() {
  const [open, setOpen] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRefs = useRef<(HTMLUListElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    if (open === null) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const menuLinks = (i: number) =>
    Array.from(menuRefs.current[i]?.querySelectorAll<HTMLAnchorElement>("a") ?? []);

  const focusLink = (i: number, index: number) => {
    const links = menuLinks(i);
    links[(index + links.length) % links.length]?.focus();
  };

  const topLevel = () =>
    Array.from(navRef.current?.querySelectorAll<HTMLElement>("[data-top]") ?? []);

  const moveTop = (current: HTMLElement, delta: number) => {
    const items = topLevel();
    const next = items[(items.indexOf(current) + delta + items.length) % items.length];
    setOpen(null);
    next?.focus();
  };

  const onTopKey = (e: KeyboardEvent<HTMLElement>, i: number, hasMenu: boolean) => {
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        moveTop(e.currentTarget, 1);
        break;
      case "ArrowLeft":
        e.preventDefault();
        moveTop(e.currentTarget, -1);
        break;
      case "ArrowDown":
      case "ArrowUp":
        if (!hasMenu) return;
        e.preventDefault();
        setOpen(i);
        requestAnimationFrame(() => focusLink(i, e.key === "ArrowDown" ? 0 : -1));
        break;
      case "Escape":
        setOpen(null);
        break;
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>, i: number) => {
    const links = menuLinks(i);
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusLink(i, index + 1),
      ArrowUp: () => focusLink(i, index - 1),
      Home: () => focusLink(i, 0),
      End: () => focusLink(i, -1),
      Escape: () => {
        setOpen(null);
        document.getElementById(`${baseId}-btn-${i}`)?.focus();
      },
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Hoofdmenu"
      className="hidden lg:block"
      onBlur={(e) => {
        if (!navRef.current?.contains(e.relatedTarget as Node)) setOpen(null);
      }}
    >
      <ul className="flex items-center gap-1">
        {nav.map((item, i) => {
          const isOpen = open === i;
          const itemClass =
            "flex min-h-11 items-center gap-2 px-4 text-[16px] font-medium text-ivory transition-colors duration-200 hover:text-gold-logo";
          if (!item.children) {
            return (
              <li key={item.label}>
                <Link href={item.href} data-top className={itemClass} onKeyDown={(e) => onTopKey(e, i, false)}>
                  {item.label}
                </Link>
              </li>
            );
          }
          return (
            <li key={item.label} className="relative">
              <button
                type="button"
                id={`${baseId}-btn-${i}`}
                data-top
                aria-expanded={isOpen}
                aria-controls={`${baseId}-menu-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => onTopKey(e, i, true)}
                className={`${itemClass} ${isOpen ? "text-gold-logo" : ""}`}
              >
                {item.label}
                <span className={isOpen ? "rotate-180 transition-transform" : "transition-transform"}>
                  <Chevron />
                </span>
              </button>
              <ul
                id={`${baseId}-menu-${i}`}
                ref={(el) => {
                  menuRefs.current[i] = el;
                }}
                hidden={!isOpen}
                onKeyDown={(e) => onMenuKey(e, i)}
                className="absolute top-full left-0 z-10 mt-2 min-w-60 rounded-[var(--radius-panel)] bg-ivory p-2 text-text shadow-[0_12px_32px_rgba(37,41,37,0.18)]"
              >
                {item.children.map((child) => (
                  <li key={child.label}>
                    <a
                      href={child.href}
                      {...externalProps(child)}
                      onClick={() => setOpen(null)}
                      className="flex min-h-11 items-center gap-3 rounded-[var(--radius-panel)] px-3 text-[16px] transition-colors duration-200 hover:bg-surface"
                    >
                      <span className="petal-dot text-gold-accent" />
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------- Mobiel: menuknop + overlay (native dialog vangt focus en sluit met Escape) ---------- */
function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    setIsOpen(true);
  };

  const closeMenu = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={openMenu}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="flex min-h-11 items-center gap-3 px-2 text-[16px] font-medium text-ivory"
      >
        Menu
        <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true" fill="currentColor">
          <rect width="22" height="2" />
          <rect y="6" width="22" height="2" />
          <rect y="12" width="14" height="2" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="mobile-nav on-dark"
        onClose={() => {
          document.documentElement.style.overflow = "";
          setIsOpen(false);
          buttonRef.current?.focus();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="container-wide flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <Logo className="h-11 w-auto" />
            <button
              type="button"
              onClick={closeMenu}
              className="flex min-h-11 items-center gap-3 px-2 text-[16px] font-medium"
            >
              Sluiten
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 2l12 12M14 2 2 14" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>

          <nav aria-label="Hoofdmenu mobiel" className="container-page flex-1 overflow-y-auto pt-6 pb-10">
            <ul className="flex flex-col gap-2">
              {nav.map((item) =>
                item.children ? (
                  <li key={item.label}>
                    <details>
                      <summary className="flex min-h-14 cursor-pointer items-center justify-between font-display text-[32px] leading-tight">
                        {item.label}
                        <Chevron />
                      </summary>
                      <ul className="flex flex-col pb-3 pl-1">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              {...externalProps(child)}
                              onClick={closeMenu}
                              className="flex min-h-12 items-center gap-3 text-[17px]"
                            >
                              <span className="petal-dot text-gold-accent" />
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="flex min-h-14 items-center font-display text-[32px] leading-tight"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>

            <div className="mt-10 flex flex-col items-start gap-4">
              <a
                href={whatsappUrl(bookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-petal btn-gold"
              >
                Boek je afspraak via WhatsApp
              </a>
              <a href={phoneUrl()} className="flex min-h-11 items-center text-[17px] underline underline-offset-4">
                Bel {formatPhone(business.phone.value)}
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="on-dark sticky top-0 z-40 bg-brand-green text-ivory">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between">
        <Logo className="h-[72px] w-auto lg:h-[100px]" />
        <DesktopNav />
        <MobileNav />
      </div>
    </header>
  );
}
