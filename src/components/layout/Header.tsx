"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { mainNav } from "@/config/site";
import { Monogram, Wordmark } from "@/components/brand/Logo";
import { Arrow, Chevron, Plus } from "@/components/ui/icons";

/**
 * Disclosure-pattern mega menu (WAI-ARIA APG "disclosure navigation"):
 * buttons with aria-expanded/aria-controls, Escape closes and restores focus,
 * outside click closes, hover opens with intent delay on fine pointers.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);

  useEffect(() => { setOpen(null); setMobile(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open !== null) { triggers.current[open]?.focus(); setOpen(null); }
      if (mobile) setMobile(false);
    };
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open, mobile]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [mobile]);

  // Hover intent: open after a short delay, close only after a generous grace period so the
  // pointer can travel from a trigger down into its panel (and back) without it vanishing.
  const hover = useCallback((i: number | null, e?: React.PointerEvent) => {
    if (e && e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      if (i !== null) hoverOpenedAt.current = Date.now();
      setOpen(i);
    }, i === null ? 400 : 80);
  }, []);
  const keepOpen = useCallback(() => window.clearTimeout(hoverTimer.current), []);

  // A click right after hover opened the same panel must not close it again.
  const onTriggerClick = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    if (open === i && Date.now() - hoverOpenedAt.current < 1200) return;
    hoverOpenedAt.current = 0;
    setOpen(open === i ? null : i);
  };

  const onPanelBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header ref={headerRef} className="site-header" data-scrolled={scrolled} data-open={open !== null || mobile}>
      <div className="container site-header__inner">
        <Link href="/" className="brand-link" aria-label="Dorsyven Industries home">
          <Monogram />
          <Wordmark />
        </Link>

        <nav className="nav-primary" aria-label="Primary" onPointerLeave={(e) => hover(null, e)} onBlur={onPanelBlur}>
          <ul>
            {mainNav.map((g, i) => (
              <li key={g.label} onPointerEnter={(e) => hover(i, e)}>
                <button
                  ref={(el) => { triggers.current[i] = el; }}
                  className="nav-trigger"
                  aria-expanded={open === i}
                  aria-controls={`mega-${i}`}
                  aria-current={isActive(g.href) ? "page" : undefined}
                  onClick={() => onTriggerClick(i)}
                >
                  {g.label}<Chevron />
                </button>
              </li>
            ))}
          </ul>
          {mainNav.map((g, i) => (
            <div key={g.label} id={`mega-${i}`} className="mega" hidden={open !== i} onPointerEnter={keepOpen}>
              {open === i && (
                <div className="container mega__inner">
                  <div className="mega__intro">
                    <span className="eyebrow">{g.label}</span>
                    <p className="h3">{g.intro}</p>
                    <Link href={g.href} className="link-arrow mt-6">Overview <Arrow /></Link>
                  </div>
                  <div className="mega__cols">
                    {g.columns.map((c) => (
                      <div key={c.heading}>
                        <span className="mono">{c.heading}</span>
                        <ul>
                          {c.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="mega__link">
                                <strong>{l.label}<Arrow /></strong>
                                {l.description && <span>{l.description}</span>}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/partners" className="btn btn--ghost btn--sm">Explore Partnerships</Link>
          <Link href="/start-project" className="btn btn--primary btn--sm">Start a Project <Arrow /></Link>
        </div>

        <button className="menu-toggle" aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile(!mobile)}>
          <span>{mobile ? "Close" : "Menu"}</span><span className="menu-toggle__bars" aria-hidden />
        </button>
      </div>

      {mobile && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {mainNav.map((g) => (
            <details key={g.label}>
              <summary>{g.label}<Plus /></summary>
              <ul>
                <li><Link href={g.href}>{g.label} overview</Link></li>
                {g.columns.flatMap((c) => c.links).filter((l) => l.href !== g.href).map((l) => (
                  <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </details>
          ))}
          <div className="btn-row">
            <Link href="/start-project" className="btn btn--primary">Start a Project <Arrow /></Link>
            <Link href="/partners" className="btn btn--ghost">Explore Partnerships <Arrow /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
