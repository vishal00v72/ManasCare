import { useEffect, useMemo, useState } from "react";
import type { AnalyticsSnapshot } from "@shared/api";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from "recharts";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot | null>(null);
  const [history, setHistory] = useState<AnalyticsSnapshot[]>([]);

  useEffect(() => {
    fetch("/api/admin/analytics", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setSnapshot(d.snapshot));

    const es = new EventSource("/api/admin/analytics/stream", { withCredentials: true } as any);
    es.addEventListener("update", (e: any) => {
      const data = JSON.parse(e.data) as AnalyticsSnapshot;
      setSnapshot(data);
      setHistory((prev) => [...prev.slice(-60), data]);
    });
    return () => es.close();
  }, []);

  const chartData = useMemo(() => history.map((h) => ({
    ts: new Date(h.ts).toLocaleTimeString(),
    activeUsers: h.activeUsers,
    avgMood: h.avgMood,
    sessionsBooked: h.sessionsBooked,
  })), [history]);

  if (!loading && (!user || user.role !== "admin")) return <Navigate to="/login" replace />;

  return (
    <main className="container mx-auto max-w-6xl py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Anonymous data analytics for authorities to recognize trends and plan interventions.</p>
      </header>

      <section className="grid gap-6 md:grid-cols-4">
        <Stat label="Active Users" value={snapshot?.activeUsers ?? 0} />
        <Stat label="Avg Mood" value={`${snapshot?.avgMood ?? 0}`}/>
        <Stat label="Sessions Booked" value={snapshot?.sessionsBooked ?? 0} />
        <Stat label="Crisis Flags" value={snapshot?.crisisFlags ?? 0} />
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="card-soft p-4">
          <h3 className="mb-3 text-sm font-semibold">Active Users (real-time)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ left: 8, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ts" hide />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line type="monotone" dataKey="activeUsers" stroke="hsl(var(--primary))" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card-soft p-4">
          <h3 className="mb-3 text-sm font-semibold">Average Mood</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ left: 8, right: 8, top: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ts" hide />
                <YAxis domain={[40, 90]} />
                <Tooltip />
                <Area type="monotone" dataKey="avgMood" stroke="hsl(var(--accent))" fill="hsl(var(--accent))" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="card-soft p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  );
}
