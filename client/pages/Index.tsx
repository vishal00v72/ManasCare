import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Pillars from "@/components/home/Pillars";

export default function Index() {
  return (
    <main>
      <Hero />
      <Pillars />
      <TrustPrivacy />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="brand-gradient absolute -left-10 -top-24 h-64 w-64 rounded-full blur-3xl" />
        <div className="brand-gradient absolute bottom-0 right-0 h-64 w-64 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-8 py-20 text-center md:py-28">
        <span className="inline-flex items-center rounded-full border bg-background/80 px-3 py-1 text-xs text-muted-foreground">
          Built for Indian higher education institutions
        </span>
        <h1 className="max-w-4xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Campus mental health, reimagined.
        </h1>
        <p className="max-w-2xl text-balance text-muted-foreground">
          A digital mental health and psychological support platform designed for Indian higher education institutions.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild className="px-6 py-6 text-base">
            <Link to="/support">Get Support</Link>
          </Button>
          <Button asChild variant="outline" className="px-6 py-6 text-base">
            <a href="#pillars">How it works</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function TrustPrivacy() {
  return (
    <section className="container mx-auto max-w-6xl py-16">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="card-soft p-6">
          <h3 className="text-lg font-semibold">Privacy by Design</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Confidentiality-first workflows with granular role-based access and anonymised analytics for administrators.
          </p>
        </div>
        <div className="card-soft p-6">
          <h3 className="text-lg font-semibold">India-first Compliance</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Built with Indian regulations and data norms in mind, suitable for universities and colleges across India.
          </p>
        </div>
        <div className="card-soft p-6">
          <h3 className="text-lg font-semibold">Evidence-based Care</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Combines AI triage, expert-led psychiatry, tele-psychiatry and digital therapeutics adapted for students.
          </p>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container mx-auto max-w-6xl py-16">
      <div className="brand-gradient rounded-2xl p-8 text-center text-primary-foreground md:p-12">
        <h3 className="text-2xl font-bold">Ready to support your students?</h3>
        <p className="mt-1 opacity-90">
          The system's architecture is built on three core pillars: Real-time Management, Support System, and Psychoeducational Mentorship, with each core housing distinct functionalities.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button asChild variant="secondary" className="text-base">
            <Link to="/support">Get Started</Link>
          </Button>
          <Button asChild variant="outline" className="bg-background/10 text-white hover:bg-background/20">
            <a href="#pillars">Explore pillars</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
