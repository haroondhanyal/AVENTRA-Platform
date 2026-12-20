"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Compass, Info, LogIn, Menu, Search, ShieldCheck, X } from "lucide-react";
import { Brand } from "@/components/brand";

const navigation = [
  { href: "/how-it-works", label: "How it works", icon: Compass },
  { href: "/committees", label: "Explore", icon: Search },
  { href: "/safety", label: "Safety", icon: ShieldCheck },
  { href: "/about", label: "About", icon: Info },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Brand />
        <nav className={`public-nav${menuOpen ? " public-nav-open" : ""}`} id="public-navigation" aria-label="Main navigation">
          {navigation.map(({ href, label, icon: Icon }) => <Link href={href} key={href} onClick={() => setMenuOpen(false)}><Icon size={16}/><span>{label}</span></Link>)}
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/login"><LogIn size={16}/><span>Log in</span></Link>
          <Link className="button button-dark button-small header-cta" href="/signup"><span className="header-cta-wide">Get started</span><span className="header-cta-short">Join</span><ArrowUpRight size={15}/></Link>
          <button className="mobile-menu-button" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="public-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </div>
    </header>
  );
}
