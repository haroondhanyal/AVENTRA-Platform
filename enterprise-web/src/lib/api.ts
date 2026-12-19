import type { User } from "./types";

export class ApiError extends Error { constructor(message: string, public status: number) { super(message); } }

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const endpoint = `/api/organizer/${path.replace(/^\//, "")}`;
  const request = () => fetch(endpoint, { ...init, headers: { ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers }, cache: "no-store" });
  let response = await request();
  if (response.status === 401) { const refreshed = await fetch("/api/session/refresh", { method: "POST" }); if (refreshed.ok) response = await request(); }
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { detail?: string; error?: { message?: string } } | null;
    throw new ApiError(body?.detail ?? body?.error?.message ?? "Could not connect to AVENTRA API.", response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function currentUser(): Promise<User | null> {
  let response = await fetch("/api/session/me", { cache: "no-store" });
  if (response.status === 401) {
    const refreshed = await fetch("/api/session/refresh", { method: "POST" });
    if (refreshed.ok) response = await fetch("/api/session/me", { cache: "no-store" });
  }
  if (!response.ok) return null;
  return response.json() as Promise<User>;
}
