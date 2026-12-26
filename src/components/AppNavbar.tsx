import { PUBLIC_DEMO, DEMO_PROFILES, demoRole } from "@/lib/public-demo";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  ClipboardList,
  Check,
  ChevronDown,
  Users,
  LayoutDashboard,
  Mail,
  Menu,
  Pill,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getStoredUser, type StoredUser } from "@/lib/auth";

type Role = NonNullable<StoredUser["role"]>;

interface NavLink {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_BY_ROLE: Record<Role, NavLink[]> = {
  patient: [
    { to: "/patient/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/medications", label: "Medicines", icon: Pill },
    { to: "/prescriptions", label: "Prescriptions", icon: ClipboardList },
    { to: "/reminders", label: "Reminders", icon: Bell },
  ],
  doctor: [{ to: "/doctor", label: "Dashboard", icon: LayoutDashboard }],
  caregiver: [{ to: "/caregiver", label: "Dashboard", icon: LayoutDashboard }],
};

const ROLE_BADGE: Record<Role, { label: string; className: string }> = {
  patient: {
    label: "Patient",
    className: "bg-accent text-accent-foreground",
  },
  doctor: {
    label: "Doctor",
    className: "bg-success/15 text-success",
  },
  caregiver: {
    label: "Caregiver",
    className: "bg-lavender/40 text-lavender-foreground",
  },
};

function getInitials(name?: string) {
  if (!name) return "U";
  const parts = name.trim().replace(/^Dr\.\s+/i, "").split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "U";
}

export function AppNavbar({ notificationCount = 0 }: { notificationCount?: number }) {
  const location = useLocation();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!PUBLIC_DEMO) setUser(getStoredUser());
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const role: Role = PUBLIC_DEMO ? demoRole(location.pathname) : (user?.role as Role) ?? "patient";
  const links = useMemo(() => NAV_BY_ROLE[role] ?? NAV_BY_ROLE.patient, [role]);
  const badge = ROLE_BADGE[role] ?? ROLE_BADGE.patient;
  const profile = PUBLIC_DEMO ? DEMO_PROFILES[role] : null;
  const displayName = profile?.displayName || user?.name?.trim() || user?.email?.split("@")[0] || "Welcome";
  const displayEmail = profile?.email || user?.email;
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-2 lg:h-20">
          {/* Left — Logo */}
          <Link to="/" className="flex shrink-0 items-center" aria-label="WellCare AI home">
            <Logo className="h-8 md:h-9" />
          </Link>

          {/* Center — desktop nav */}
          <nav className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
            {links.map((l) => (
              <NavItem key={l.to} link={l} active={isActive(location.pathname, l.to)} />
            ))}
          </nav>

          {/* Right — user + actions (desktop) */}
          <div className="hidden items-center gap-2 lg:flex">
            <NotificationBell count={notificationCount} role={role} />

            <div className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-background/60 py-1.5 pl-1.5 pr-3 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-xs font-bold text-primary-foreground">
                {getInitials(displayName)}
              </div>
              <div className="flex flex-col leading-tight">
                <span title={displayName} className="max-w-[140px] truncate text-sm font-semibold text-foreground">
                  {displayName}
                </span>
                {displayEmail && (
                  <span title={displayEmail} className="max-w-[140px] truncate text-[10px] text-muted-foreground">
                    {displayEmail}
                  </span>
                )}
                <span
                  className={`mt-0.5 inline-flex w-fit items-center rounded-full px-1.5 py-0 text-[9px] font-bold uppercase tracking-wider ${badge.className}`}
                >
                  {badge.label}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-1">
              <Link
                to="/contact"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border border-border/60 bg-background px-3 font-semibold text-foreground hover:bg-muted ${PUBLIC_DEMO ? "h-8 text-xs" : "h-10 text-sm"}`}
              >
                <Mail className="h-4 w-4" />
                <span>Contact Us</span>
              </Link>
              {PUBLIC_DEMO && <DashboardSwitcher role={role} />}
            </div>
          </div>

          {/* Mobile right cluster */}
          <div className="flex items-center gap-1 lg:hidden">
            <Link to="/contact" aria-label="Contact Us" className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-primary hover:bg-muted"><Mail className="h-5 w-5" /></Link>
            <NotificationBell count={notificationCount} role={role} />
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-foreground hover:bg-muted transition-smooth"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile sheet */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden border-t border-border/40 bg-background lg:hidden"
            >
              <div className="container-page max-h-[55dvh] overflow-y-auto space-y-3 py-4">
                <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-mist p-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-sm font-bold text-primary-foreground">
                    {getInitials(displayName)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{displayName}</p>
                    {displayEmail && <p className="break-all text-xs text-muted-foreground">{displayEmail}</p>}
                    <span
                      className={`mt-1 inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  {links.map((l) => {
                    const active = isActive(location.pathname, l.to);
                    return (
                      <Link
                        key={l.to}
                        to={l.to}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-smooth ${
                          active
                            ? "bg-gradient-primary text-primary-foreground shadow-cta"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <l.icon className="h-4 w-4" />
                        {l.label}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border/60 bg-background px-4 py-3 text-sm font-semibold text-primary hover:bg-muted"
                >
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Link>
                {PUBLIC_DEMO && (
                  <DashboardSwitcher role={role} mobile onSelect={() => setMenuOpen(false)} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile bottom tab bar (only when menu is closed and there are 2+ links) */}
      {links.length > 1 && !menuOpen && (
        <nav className="fixed bottom-[calc(0.5rem+env(safe-area-inset-bottom))] left-2 right-2 z-30 lg:hidden">
          <div className="mx-auto flex max-w-md items-center justify-around rounded-3xl border border-border/60 bg-background/95 p-1.5 shadow-elevated backdrop-blur-xl">
            {links.map((l) => {
              const active = isActive(location.pathname, l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-0.5 py-2 transition-smooth ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <l.icon className={`h-5 w-5 ${active ? "" : ""}`} />
                  <span className="text-[9px] min-[375px]:text-[10px] font-semibold">{l.label}</span>
                  {active && (
                    <motion.span
                      layoutId="bottom-active-dot"
                      className="absolute -top-1 h-1 w-6 rounded-full bg-gradient-primary"
                    />
                  )}
                </Link>
              );
            })}
            <Link
              to="/contact"
              className="relative flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-xl px-0.5 py-2 text-muted-foreground hover:text-primary"
              aria-label="Contact Us"
            >
              <Mail className="h-5 w-5" />
              <span className="text-[9px] min-[375px]:text-[10px] font-semibold">Contact</span>
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}

/* -------------------- Sub-components -------------------- */


const DASHBOARDS = [
  { role: "patient", to: "/patient/dashboard", label: "Patient", icon: User },
  { role: "doctor", to: "/doctor", label: "Doctor", icon: Stethoscope },
  { role: "caregiver", to: "/caregiver", label: "Caregiver", icon: Users },
] as const;

function DashboardSwitcher({
  role,
  mobile = false,
  onSelect,
}: {
  role: Role;
  mobile?: boolean;
  onSelect?: () => void;
}) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`group inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border/60 bg-background px-2.5 font-semibold text-foreground transition-smooth hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent ${mobile ? "min-h-11 text-sm" : "h-8 text-xs"}`}
          aria-label="Switch dashboard"
        >
          <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
          <span>Switch Dashboard</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="min-w-44 w-[var(--radix-dropdown-menu-trigger-width)] rounded-xl border-border/60 bg-background p-1.5 shadow-elevated"
      >
        {DASHBOARDS.map((dashboard) => {
          const active = dashboard.role === role;
          return (
            <DropdownMenuItem
              key={dashboard.role}
              asChild
              onSelect={onSelect}
              className={`min-h-10 cursor-pointer rounded-lg px-3 font-medium ${active ? "bg-accent text-primary" : "text-foreground"}`}
            >
              <Link to={dashboard.to} aria-current={active ? "page" : undefined}>
                <dashboard.icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{dashboard.label}</span>
                {active && <Check className="h-4 w-4 shrink-0" aria-label="Current dashboard" />}
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function NavItem({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <Link
      to={link.to}
      className={`relative inline-flex items-center gap-2 rounded-xl px-2 xl:px-3.5 py-2 text-sm font-semibold transition-smooth ${
        active ? "text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <link.icon className="h-4 w-4" />
      {link.label}
      {active && (
        <motion.span
          layoutId="navbar-active-pill"
          className="absolute inset-0 -z-10 rounded-xl bg-accent"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
    </Link>
  );
}

function NotificationBell({ count, role }: { count: number; role: Role }) {
  return (
    <Link
      to={role === "patient" ? "/reminders" : role === "doctor" ? "/doctor" : "/caregiver"}
      hash={role === "patient" ? undefined : "alerts"}
      aria-label={`Notifications${count ? ` (${count} unread)` : ""}`}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-smooth hover:bg-muted hover:text-foreground"
    >
      <Bell className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground ring-2 ring-background">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}

/* -------------------- Helpers -------------------- */

function isActive(pathname: string, to: string) {
  if (to === "/dashboard") return pathname === to || pathname.startsWith("/dashboard/");
  return pathname === to || pathname.startsWith(to + "/");
}

/* Re-export role icons for consumers if needed */
export { Pill, Stethoscope, User };
