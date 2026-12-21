"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Bell, CalendarClock, CircleHelp, Compass, CreditCard, LayoutDashboard, LogOut, Menu, Settings2, UsersRound, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { ProfileAvatar } from "@/components/profile-avatar";
import { applyAppearance, readPreferences } from "@/components/appearance-preferences";
import { currentUser } from "@/lib/api";
import type { User } from "@/lib/types";

const navigation = [
  { label: "Overview", href: "/app", icon: LayoutDashboard },
  { label: "Discover committees", href: "/committees", icon: Compass },
  { label: "My committees", href: "/app/committees", icon: UsersRound },
  { label: "Payments", href: "/app/payments", icon: CreditCard },
  { label: "Payout information", href: "/app/payouts", icon: CalendarClock },
  { label: "Notifications", href: "/app/notifications", icon: Bell },
  { label: "Help & support", href: "/app/support", icon: CircleHelp },
  { label: "Profile & settings", href: "/app/settings", icon: Settings2 },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    applyAppearance(readPreferences());
    const profileUpdated = (event: Event) => setUser((event as CustomEvent<User>).detail);
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const updateColorScheme = () => applyAppearance(readPreferences());
    window.addEventListener("aventra:profile-updated", profileUpdated);
    colorScheme.addEventListener("change", updateColorScheme);
    currentUser<User>().then(async (result) => {
      if (!result) {
        const refreshed = await fetch("/api/session/refresh", { method: "POST" });
        if (refreshed.ok) {
          const next = await currentUser<User>();
          if (next) setUser(next);
          else router.replace("/login");
        } else router.replace("/login");
      } else setUser(result);
    }).catch(() => router.replace("/login")).finally(() => setReady(true));
    return () => { window.removeEventListener("aventra:profile-updated", profileUpdated); colorScheme.removeEventListener("change", updateColorScheme); };
  }, [router]);

  async function signOut() {
    await fetch("/api/session/logout", { method: "POST" });
    router.replace("/");
    router.refresh();
  }

  const initials = user?.display_name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() ?? "A";
  const countryName = user?.country_code ? new Intl.DisplayNames([user.preferred_language ?? "en"], { type: "region" }).of(user.country_code) : "Set location";
  const countryFlag = user?.country_code ? String.fromCodePoint(...user.country_code.toUpperCase().split("").map((letter) => 127397 + letter.charCodeAt(0))) : "🌐";

  return (
    <div className="dashboard-frame">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand"><Brand /><button className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <div className="workspace-label">CUSTOMER SPACE</div>
        <nav className="sidebar-nav" aria-label="Customer navigation">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || (href !== "/app" && pathname.startsWith(href));
            return <Link key={href} href={href} onClick={() => setMenuOpen(false)} className={`sidebar-link ${active ? "sidebar-link-active" : ""}`}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === "Notifications" && <span className="nav-dot" />}</Link>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card"><div className="support-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><span>Our support team is here.</span><Link href="/app/support">Visit help center <span aria-hidden="true">→</span></Link></div>
          <button className="sidebar-link signout-button" onClick={signOut}><LogOut size={18} /><span>Sign out</span></button>
          <div className="sidebar-profile"><ProfileAvatar style={user?.avatar_style} initials={initials} /><span className="profile-meta"><strong>{user?.display_name || "AVENTRA member"}</strong><small>{user?.email}</small></span><span className="online-dot" /></div>
        </div>
      </aside>
      {menuOpen && <button className="sidebar-scrim" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <button className="icon-button menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <div className="breadcrumbs"><span>My space</span><span className="crumb-separator">/</span><strong>{navigation.find((item) => item.href === pathname)?.label ?? (pathname.startsWith("/committees/") ? "Committee details" : "Overview")}</strong></div>
          <div className="topbar-actions"><span className="country-pill"><span>{countryFlag}</span> {countryName}</span><Link className="topbar-bell" href="/app/notifications" aria-label="Notifications"><Bell size={19} /><span /></Link><ProfileAvatar style={user?.avatar_style} initials={initials} size="small" /></div>
        </header>
        <main className="dashboard-content">
          {!ready ? <div className="page-loading"><span className="loading-orb" />Loading your space…</div> : user ? children : <div className="page-loading"><span className="loading-orb" />Taking you to sign in…</div>}
        </main>
      </section>
    </div>
  );
}
