/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export type Role = "student" | "admin";
export interface User { id: string; email: string; role: Role }
export interface MeResponse { user: User }
export interface AnalyticsSnapshot {
  activeUsers: number;
  avgMood: number;
  sessionsBooked: number;
  crisisFlags: number;
  ts: number;
}
