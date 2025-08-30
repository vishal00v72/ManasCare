import { RequestHandler } from "express";
import { z } from "zod";

export type Role = "student" | "admin";
export interface SessionUser { id: string; email: string; role: Role }

const sessions = new Map<string, SessionUser>();

function parseCookies(cookieHeader?: string) {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  cookieHeader.split(";").forEach((part) => {
    const [k, ...v] = part.trim().split("=");
    out[k] = decodeURIComponent(v.join("="));
  });
  return out;
}

function newSessionId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const me: RequestHandler = (req, res) => {
  const sid = parseCookies(req.headers.cookie)?.sid;
  const user = sid ? sessions.get(sid) : undefined;
  if (!user) return res.status(401).json({ error: "unauthenticated" });
  res.json({ user });
};

const loginSchema = z.object({ email: z.string().email(), role: z.enum(["student", "admin"]) });
export const login: RequestHandler = (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "invalid_input" });
  const { email, role } = parsed.data;
  const user: SessionUser = { id: newSessionId(), email, role };
  const sid = newSessionId();
  sessions.set(sid, user);
  res.setHeader(
    "Set-Cookie",
    `sid=${encodeURIComponent(sid)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}`,
  );
  res.json({ user });
};

export const logout: RequestHandler = (req, res) => {
  const sid = parseCookies(req.headers.cookie)?.sid;
  if (sid) sessions.delete(sid);
  res.setHeader("Set-Cookie", "sid=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0");
  res.json({ ok: true });
};

export function requireAuth(req: any, res: any, next: any) {
  const sid = parseCookies(req.headers.cookie)?.sid;
  const user = sid ? sessions.get(sid) : undefined;
  if (!user) return res.status(401).json({ error: "unauthenticated" });
  (req as any).user = user;
  next();
}

export function requireAdmin(req: any, res: any, next: any) {
  const sid = parseCookies(req.headers.cookie)?.sid;
  const user = sid ? sessions.get(sid) : undefined;
  if (!user) return res.status(401).json({ error: "unauthenticated" });
  if (user.role !== "admin") return res.status(403).json({ error: "forbidden" });
  (req as any).user = user;
  next();
}
