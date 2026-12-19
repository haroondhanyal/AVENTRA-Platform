import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p className="footer-note">One Network. Shared Prosperity.</p>
        </div>
        <div className="footer-links">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/safety">Safety &amp; trust</Link>
          <Link href="/help">Help center</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-links">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/pricing">Fees</Link>
          <span>Pakistan · More countries coming</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AVENTRA. All rights reserved.</span>
        <span>Community finance, with clarity.</span>
      </div>
    </footer>
  );
}
