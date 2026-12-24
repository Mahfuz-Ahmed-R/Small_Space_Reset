import SocialShare from "@/components/SocialShare";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <strong className="serif" style={{ fontSize: "1.25rem" }}>{SITE_CONFIG.brand}</strong>
            <p style={{ color: "var(--muted)", marginTop: "8px", maxWidth: "24rem" }}>
              {SITE_CONFIG.tagline}
            </p>
            <p style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
              Pinterest:{" "}
              <a href={`https://www.pinterest.com/${SITE_CONFIG.pinterest.replace("@", "")}/`} target="_blank" rel="noopener noreferrer">{SITE_CONFIG.pinterest}</a>
            </p>
            <SocialShare compact label="Share with friends" />
          </div>

          <div>
            <strong>Categories</strong>
            <ul className="footer-links">
              {SITE_CONFIG.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong>Publication</strong>
            <ul className="footer-links">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Use</Link></li>
              
            </ul>
          </div>
        </div>
        <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--line)", fontSize: "0.84rem", color: "var(--muted)" }}>
          Â© {new Date().getFullYear()} {SITE_CONFIG.brand}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

