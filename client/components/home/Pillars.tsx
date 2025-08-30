type Feature = { title: string; };

type Pillar = {
  title: string;
  description: string;
  color: "primary" | "accent" | "secondary";
  features: Feature[];
};

const pillars: Pillar[] = [
  {
    title: "Real-time Management",
    description:
      "Live insights and operational controls for campus wellbeing programs.",
    color: "primary",
    features: [
      { title: "Real-time Anonymous Analytics" },
      { title: "Real-time Confidential Bookings" },
      { title: "Real-time Analytics Dashboard" },
    ],
  },
  {
    title: "Support System",
    description:
      "Immediate access to care with AI triage and escalation to experts.",
    color: "accent",
    features: [
      { title: "AI Driven Psychiatry & First Aid" },
      { title: "Expert Driven Psychiatry/Tele-psychiatry" },
      { title: "Digital Therapeutics" },
    ],
  },
  {
    title: "Psychoeducational Mentorship",
    description:
      "Resources and peer-led programs that build resilient communities.",
    color: "secondary",
    features: [
      { title: "Resource Hub" },
      { title: "Online Forum & Peer Support" },
      { title: "Resource Hub (Advanced Collections)" },
    ],
  },
];

export default function Pillars() {
  return (
    <section id="pillars" className="container mx-auto max-w-6xl py-16">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight">Three Core Pillars</h2>
        <p className="mt-2 text-muted-foreground">
          The system's architecture is built on three core pillars: Real-time Management, Support System, and Psychoeducational Mentorship, with each core housing distinct functionalities.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <article key={p.title} className="card-soft p-6">
            <div
              className={`h-1.5 rounded-full ${
                p.color === "primary"
                  ? "bg-primary"
                  : p.color === "accent"
                  ? "bg-accent"
                  : "bg-secondary"
              }`}
            />
            <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
            <ul className="mt-4 space-y-2">
              {p.features.map((f) => (
                <li
                  key={f.title}
                  className="flex items-center gap-2 rounded-md border bg-background/40 px-3 py-2 text-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>{f.title}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
