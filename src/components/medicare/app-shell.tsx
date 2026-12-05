import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  Activity,
  BellRing,
  FileText,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Pill,
  RotateCcw,
  Settings2,
  UsersRound,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { profileQueryOptions } from "@/lib/medicare-data";
import type { MedicarePath } from "@/lib/medicare-domain";

const navigation: { to: MedicarePath; label: string; icon: typeof LayoutDashboard }[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/medicines", label: "Medicines", icon: Pill },
  { to: "/reminders", label: "Reminders", icon: BellRing },
  { to: "/prescriptions", label: "Prescriptions", icon: FileText },
  { to: "/refill", label: "Refill watch", icon: RotateCcw },
  { to: "/family", label: "Family view", icon: UsersRound },
  { to: "/reports", label: "Reports", icon: Activity },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQueryOptions());

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("We couldn’t sign out. Please try again.");
      return;
    }
    await navigate({ to: "/login", replace: true });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-topline">
          <Link to="/dashboard" className="brand-lockup">
            <span className="brand-symbol"><HeartPulse aria-hidden="true" /></span>
            <span className="brand-name">Medicare<span>+</span></span>
          </Link>
          <Button className="mobile-signout" variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sign out" title="Sign out">
            <LogOut aria-hidden="true" />
          </Button>
        </div>
        <nav className="app-navigation" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link key={item.to} to={item.to} className={`nav-link${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-account">
          <span className="account-avatar" aria-hidden="true">{profile.name.charAt(0).toUpperCase()}</span>
          <span className="account-copy"><strong>{profile.name}</strong><small>{profile.email}</small></span>
          <Button variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sign out" title="Sign out">
            <LogOut aria-hidden="true" />
          </Button>
        </div>
      </aside>
      <main className="main-area">
        <header className="app-topbar">
          <div>
            <p className="eyebrow">YOUR HEALTH, ORGANIZED</p>
            <p className="topbar-date">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p>
          </div>
          <div className="account-summary">
            <span className="account-avatar" aria-hidden="true">{profile.name.charAt(0).toUpperCase()}</span>
            <span>{profile.name}</span>
          </div>
        </header>
        {children}
        <footer className="app-footer">
          Personal organization only. Confirm medicine names and instructions with a qualified healthcare professional.
        </footer>
      </main>
    </div>
  );
}