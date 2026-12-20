import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { Monogram, Wordmark } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="stack" style={{ ["--stack" as string]: "1.25rem" }}>
            <Monogram className="monogram" />
            <p className="h3" style={{ maxWidth: "16ch" }}>{site.tagline}</p>
            <p className="small" style={{ maxWidth: "40ch" }}>
              Advisory, technology sourcing and procurement coordination for industrial robotics and life sciences automation. Based in {site.region}.
            </p>
          </div>
          <nav className="footer-cols" aria-label="Footer">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2>{col.heading}</h2>
                <ul>{col.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-word" aria-hidden><Wordmark /></div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <ul>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            {site.social.map((s) => <li key={s.href}><a href={s.href} rel="me noopener">{s.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
