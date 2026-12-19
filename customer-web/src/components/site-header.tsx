import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="public-nav" aria-label="Main navigation">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/committees">Explore</Link>
          <Link href="/safety">Safety</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/login">Log in</Link>
          <Link className="button button-dark button-small" href="/signup">
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </header>
  );
}
