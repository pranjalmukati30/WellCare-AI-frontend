import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Calendar, Code2, Mail, Server } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { developers } from "@/lib/team";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — WellCare AI" },
      {
        name: "description",
        content:
          "Contact the developers of WellCare AI for project enquiries, feedback and clinic demo requests.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const primaryEmail = developers.find((developer) => developer.email)?.email;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="relative overflow-hidden bg-gradient-hero">
        <div className="pointer-events-none absolute inset-0 bg-gradient-mesh opacity-40" />
        <div className="container-page relative py-12 md:py-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
          <div className="mx-auto mb-10 mt-8 max-w-2xl text-center md:mb-14">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              Contact <span className="text-gradient-primary">us</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              Have questions about WellCare AI, want to share feedback, or interested in a
              demonstration? Get in touch with our development team.
            </p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {developers.map((developer, index) => {
              const Icon = index === 0 ? Code2 : Server;
              return (
                <section
                  key={developer.name}
                  className="flex min-w-0 flex-col rounded-3xl border border-border/60 bg-white p-7 shadow-card md:p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-semibold text-foreground">
                    {developer.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{developer.role}</p>
                  {developer.email && (
                    <a
                      href={`mailto:${developer.email}`}
                      className="mt-6 flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      {developer.email}
                    </a>
                  )}
                </section>
              );
            })}
          </div>
          <section className="mx-auto mt-6 flex max-w-4xl flex-col items-start gap-4 rounded-3xl border border-primary/15 bg-primary/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Book a clinic demo
                </h2>
                <p className="mt-1 max-w-md text-sm text-muted-foreground">
                  Send us an email to discuss a walkthrough of the WellCare AI platform.
                </p>
              </div>
            </div>
            {primaryEmail && (
              <a
                href={`mailto:${primaryEmail}?subject=${encodeURIComponent("WellCare AI — Clinic Demo Request")}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-cta hover:opacity-95"
              >
                Request a demo <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
