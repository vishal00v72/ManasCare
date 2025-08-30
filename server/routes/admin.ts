import { RequestHandler } from "express";
import { requireAdmin } from "./auth";

export type AnalyticsSnapshot = {
  activeUsers: number;
  avgMood: number; // 0-100 anonymised average
  sessionsBooked: number;
  crisisFlags: number;
  ts: number;
};

let latest: AnalyticsSnapshot = {
  activeUsers: 12,
  avgMood: 72,
  sessionsBooked: 5,
  crisisFlags: 0,
  ts: Date.now(),
};

export const getAnalytics: RequestHandler = (req, res) => {
  // requireAdmin already attached in router
  res.json({ snapshot: latest });
};

export const streamAnalytics: RequestHandler = (req, res) => {
  // requireAdmin already attached in router
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const send = () => {
    res.write(`event: update\n`);
    res.write(`data: ${JSON.stringify(latest)}\n\n`);
  };
  send();

  const interval = setInterval(() => {
    // simple random walk to simulate real-time changes; values are anonymous aggregates only
    latest = {
      activeUsers: Math.max(0, latest.activeUsers + (Math.random() > 0.5 ? 1 : -1)),
      avgMood: Math.max(40, Math.min(90, latest.avgMood + (Math.random() - 0.5) * 2)),
      sessionsBooked: Math.max(0, latest.sessionsBooked + (Math.random() > 0.7 ? 1 : 0)),
      crisisFlags: Math.max(0, latest.crisisFlags + (Math.random() > 0.95 ? 1 : 0)),
      ts: Date.now(),
    };
    send();
  }, 3000);

  req.on("close", () => {
    clearInterval(interval);
  });
};

export const adminMiddleware = requireAdmin;
