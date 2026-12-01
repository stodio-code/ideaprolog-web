"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonIcon, buttonStyles } from "@/components/ui/button";
import { ArrowRightIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";
import { TrackedAnchor, TrackedLink } from "@/components/ui/tracked-link";
import { headerCta, mainNav, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Header berubah menjadi panel kaca setelah halaman bergeser 24px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer seluler: kunci scroll, tutup dengan Escape, fokus ke tautan pertama.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 80rem)").matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled && !open;
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,backdrop-filter] duration-300",
        solid
          ? "bg-white/80 shadow-[0_1px_0_rgba(15,35,66,0.08)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
        <Link
          href="/"
          onClick={close}
          className="relative z-10 shrink-0 rounded-md"
          aria-label={`${site.name}, ke Beranda`}
        >
          <Image
            src={site.logo.white}
            alt=""
            width={264}
            height={72}
            loading="eager"
            className={cn("h-9 w-auto transition-opacity duration-300 lg:h-10", solid ? "opacity-0" : "opacity-100")}
          />
          <Image
            src={site.logo.color}
            alt=""
            width={264}
            height={72}
            loading="eager"
            className={cn(
              "absolute inset-0 h-9 w-auto transition-opacity duration-300 lg:h-10",
              solid ? "opacity-100" : "opacity-0",
            )}
          />
        </Link>

        <nav aria-label="Utama" className="hidden xl:block">
          <ul
            className={cn(
              "flex items-center gap-1 rounded-full p-1 transition-colors duration-300",
              solid ? "bg-navy-900/[0.04]" : "bg-white/[0.06] ring-1 ring-inset ring-white/10",
            )}
          >
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 2xl:px-3.5",
                      solid
                        ? active
                          ? "bg-white text-navy-900 shadow-sm ring-1 ring-slate-200"
                          : "text-ink-muted hover:text-navy-900"
                        : active
                          ? "bg-white/12 text-white"
                          : "text-navy-200 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <TrackedLink
              href={headerCta.href}
              event="cta_header_click"
              params={{ cta_label: headerCta.label, page_path: "auto" }}
              className={buttonStyles(solid ? "primary" : "light", "md")}
            >
              <span className="2xl:hidden">{headerCta.shortLabel}</span>
              <span className="hidden 2xl:inline">{headerCta.label}</span>
            </TrackedLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={cn(
              "relative z-10 inline-flex size-11 items-center justify-center rounded-full transition-colors xl:hidden",
              open || !solid
                ? "text-white ring-1 ring-inset ring-white/20 hover:bg-white/10"
                : "text-navy-900 ring-1 ring-inset ring-slate-300 hover:bg-surface-sunken",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={drawerRef}
        hidden={!open}
        className="fixed inset-0 overflow-y-auto overscroll-contain bg-navy-950 px-5 pt-[calc(5rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8 xl:hidden"
      >
        <nav aria-label="Utama (seluler)" className="mx-auto flex min-h-full max-w-xl flex-col">
          <ul className="space-y-1">
            {mainNav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="animate-enter" style={{ animationDelay: `${60 + i * 40}ms` }}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center justify-between rounded-2xl px-4 text-xl font-semibold tracking-tight transition-colors",
                      active ? "bg-white/8 text-white" : "text-navy-200 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {item.label}
                    {active && <span aria-hidden className="size-2 rounded-full bg-teal-300" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto space-y-3 pt-10">
            <TrackedLink
              href={headerCta.href}
              onClick={close}
              event="cta_header_click"
              params={{ cta_label: headerCta.label, page_path: "auto" }}
              className={buttonStyles("light", "lg", "w-full")}
            >
              {headerCta.label}
              <ButtonIcon>
                <ArrowRightIcon />
              </ButtonIcon>
            </TrackedLink>
            <TrackedAnchor
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              event="click_whatsapp"
              params={{ button_location: "header", page_path: "auto" }}
              className={buttonStyles("ghost-dark", "lg", "w-full")}
            >
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              WhatsApp {WHATSAPP_DISPLAY}
            </TrackedAnchor>
          </div>
        </nav>
      </div>
    </header>
  );
}
