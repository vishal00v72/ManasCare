import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { login, logout, me } from "./routes/auth";
import { adminMiddleware, getAnalytics, streamAnalytics } from "./routes/admin";

export function createServer() {
  const app = express();

  // Middleware
  app.use(
    cors({
      origin: true,
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes
  app.post("/api/auth/login", login);
  app.post("/api/auth/logout", logout);
  app.get("/api/auth/me", me);

  // Admin analytics
  app.get("/api/admin/analytics", adminMiddleware, getAnalytics);
  app.get("/api/admin/analytics/stream", adminMiddleware, streamAnalytics);

  return app;
}
