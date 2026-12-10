"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Logo from "@/components/logo-component/Logo";
import Ph from "@/components/redesign/ui/Ph";
import { CONTACT, MENU, type MenuKey } from "@/data/redesign/site";

/**
 * Header + full-screen curtain menu.
 * - Header: normal bar at the top, floating glass pill while scrolling down, normal bar again on scroll up.
 * - Menu: hover/focus a link to swap the preview picture (cross-fade only), Esc or Close to dismiss.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<MenuKey>(
    pathname.startsWith("/who-we-are") ? "about" : "cap",
  );
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = useCallback(() => {
    setOpen(true);
    window.setTimeout(() => closeBtnRef.current?.focus(), 60);
  }, []);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    // keep the header hidden while the curtain retracts, so it does not flash over the menu
    const body = document.body;
    body.classList.add("menu-closing");
    if (closingTimer.current) clearTimeout(closingTimer.current);
    closingTimer.current = setTimeout(
      () => body.classList.remove("menu-closing"),
      320,
    );
    if (returnFocus) menuBtnRef.current?.focus();
  }, []);

  // body state used by the stylesheet (page scroll lock, header hiding)
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  useEffect(() => {
    const body = document.body;
    return () => body.classList.remove("menu-open", "menu-closing");
  }, []);

  // close the menu after any navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeMenu]);

  // smart header: pill on scroll down, normal bar on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y <= 40) setScrolled(false);
      else if (y > last + 4) setScrolled(true);
      else if (y < last - 4) setScrolled(false);
      last = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const onLinkClick = () => {
    if (open) closeMenu();
  };

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="wrap">
          <Link
            className="brand-link"
            href="/"
            aria-label="Concepteur Technologies, home"
            onClick={onLinkClick}
          >
            <Logo scale={0.4} />
          </Link>
          <div className="header-cta">
            <Link
              className="btn btn--lime hide-sm"
              href="/#contact"
              onClick={onLinkClick}
            >
              Let’s talk<i className="arr" />
            </Link>
            <button
              ref={menuBtnRef}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="overlay"
              onClick={() => (open ? closeMenu(true) : openMenu())}
            >
              <span className="lbl">{open ? "Close" : "Menu"}</span>
              <span className="burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className="overlay"
        id="overlay"
        data-active={active}
        data-lenis-prevent
        inert={!open}
        aria-label="Site menu"
      >
        <div className="wrap o-top">
          <button
            ref={closeBtnRef}
            className="o-close"
            type="button"
            aria-label="Close menu"
            onClick={() => closeMenu(true)}
          >
            <span>Close</span>
            <i aria-hidden="true" />
          </button>
        </div>
        <div className="wrap o-grid">
          <nav className="o-nav" aria-label="Main">
            {MENU.map((item) => (
              <div
                key={item.key}
                className="o-item"
                data-key={item.key}
                data-on={active === item.key ? "" : undefined}
                onMouseEnter={() => setActive(item.key)}
                onFocus={() => setActive(item.key)}
              >
                <MenuAnchor className="o-link" href={item.href} onClick={onLinkClick}>
                  <span>{item.label}</span>
                </MenuAnchor>
                <ul className="o-subs">
                  {item.subs.map((s) => (
                    <li key={s.label + s.href}>
                      <MenuAnchor href={s.href} onClick={onLinkClick}>
                        {s.label}
                      </MenuAnchor>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="o-side" aria-hidden="true">
            {MENU.map((item) => (
              <div key={item.key} className={`o-pv pv-${item.key}`}>
                <Ph
                  fill
                  id={item.preview.id}
                  tone={item.preview.tone}
                  alt={item.preview.alt}
                  sizes="(max-width: 980px) 0px, 40vw"
                />
                <p className="o-cap">{item.preview.caption}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap o-foot">
          <div>
            <span>Email</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div>
            <span>Phone</span>
            <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
          </div>
          <div>
            <span>Office</span>
            {CONTACT.officeShort}
          </div>
          <Link className="btn btn--lime" href="/#contact" onClick={onLinkClick}>
            Let’s talk<i className="arr" />
          </Link>
        </div>
      </div>
    </>
  );
}

/** Internal paths use next/link; mailto: and tel: stay plain anchors. */
function MenuAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (/^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href} onClick={onClick}>
      {children}
    </Link>
  );
}
