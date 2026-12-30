import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { developers } from "@/lib/team";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-white">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.7fr_1fr_1.15fr]">
          <div>
            <Link to="/" aria-label="WellCare AI home">
              <Logo className="h-9" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Smarter Care, Every Day. AI-powered medication management for patients, families and
              clinics.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="/#features" className="transition-smooth hover:text-primary">
                  Features
                </a>
              </li>
              <li>
                <a href="/#how" className="transition-smooth hover:text-primary">
                  How it works
                </a>
              </li>
              <li>
                <a href="/#dashboard" className="transition-smooth hover:text-primary">
                  Dashboards
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="transition-smooth hover:text-primary">
                  Enter Application
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">Developers</h2>
            <ul className="mt-4 space-y-4">
              {developers.map((developer) => (
                <li key={developer.name}>
                  <p className="text-sm font-semibold text-foreground">{developer.name}</p>
                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-muted-foreground">
                    {developer.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-foreground">Contact Us</h2>
            <ul className="mt-4 space-y-3">
              {developers
                .filter((developer) => developer.email)
                .map((developer) => (
                  <li key={developer.name}>
                    <a
                      href={`mailto:${developer.email}`}
                      className="flex items-start gap-2 break-all text-sm text-muted-foreground transition-smooth hover:text-primary"
                    >
                      <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                      {developer.email}
                    </a>
                  </li>
                ))}
            </ul>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Contact the team <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} WellCare AI. All rights reserved.</span>
          <span>Made with care in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}
