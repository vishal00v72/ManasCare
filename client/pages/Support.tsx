import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Support() {
  return (
    <main className="container mx-auto max-w-5xl py-14">
      <section className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight">Get Support</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          Confidential access to care. Choose a path below or tell me which flows you want and I will implement them next.
        </p>
      </section>
      <div className="grid gap-6 md:grid-cols-3">
        <Card title="Self‑Help Tools" desc="Evidence-based modules for anxiety, mood, and sleep."/>
        <Card title="Book a Session" desc="Confidential slots with campus counselors or psychiatrists."/>
        <Card title="24x7 First Aid" desc="AI triage with escalation to licensed experts when needed."/>
      </div>
      <div className="mt-10">
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </main>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="card-soft p-6">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      <div className="mt-4">
        <Button variant="secondary">Explore</Button>
      </div>
    </div>
  );
}
