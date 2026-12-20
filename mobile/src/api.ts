import * as SecureStore from "expo-secure-store";
import { readPublicCache, writePublicCache } from "./offline-cache";

const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");
const ACCESS_KEY = "aventra_access";
const REFRESH_KEY = "aventra_refresh";

type Tokens = { access_token: string; refresh_token: string; expires_in: number };

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

async function saveTokens(tokens: Tokens) {
  await SecureStore.setItemAsync(ACCESS_KEY, tokens.access_token);
  await SecureStore.setItemAsync(REFRESH_KEY, tokens.refresh_token);
}

export async function clearTokens() {
  await SecureStore.deleteItemAsync(ACCESS_KEY);
  await SecureStore.deleteItemAsync(REFRESH_KEY);
}

export async function signIn(email: string, password: string) {
  const response = await fetch(`${API_URL}/api/v1/auth/login`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }),
  });
  const result = await response.json();
  if (!response.ok) throw new ApiError(result.detail ?? result.error?.message ?? "Could not sign in.", response.status);
  await saveTokens(result);
  return result.user;
}

export async function signUp(email: string, password: string, display_name: string) {
  const response = await fetch(`${API_URL}/api/v1/auth/register`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, display_name, terms_accepted: true }),
  });
  const result = await response.json();
  if (!response.ok) throw new ApiError(result.detail ?? result.error?.message ?? "Could not create your account.", response.status);
  await saveTokens(result);
  return result.user;
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const normalizedPath = path.replace(/^\//, "");
  const publicRead = (init.method ?? "GET").toUpperCase() === "GET" && /^committees(?:\?.*|\/[^/?]+)?$/.test(normalizedPath);
  const call = async (token: string | null) => fetch(`${API_URL}/api/v1/${normalizedPath}`, {
    ...init,
    headers: { ...(init.body ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...init.headers },
  });

  let access = await SecureStore.getItemAsync(ACCESS_KEY);
  let response: Response;
  try {
    response = await call(access);
  } catch (reason) {
    if (publicRead) {
      const cached = await readPublicCache<T>(normalizedPath);
      if (cached !== null && typeof cached === "object") return { ...cached, offline_cache: true } as T;
    }
    throw reason;
  }
  if (response.status === 401) {
    const refreshToken = await SecureStore.getItemAsync(REFRESH_KEY);
    if (refreshToken) {
      const refreshed = await fetch(`${API_URL}/api/v1/auth/refresh`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: refreshToken }),
      });
      if (refreshed.ok) {
        const tokens = await refreshed.json() as Tokens;
        await saveTokens(tokens);
        access = tokens.access_token;
        response = await call(access);
      } else await clearTokens();
    }
  }

  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new ApiError(result?.detail ?? result?.error?.message ?? "Could not connect to AVENTRA API.", response.status);
  }
  if (response.status === 204) return undefined as T;
  const result = await response.json() as T;
  if (publicRead) await writePublicCache(normalizedPath, result);
  return result;
}

export async function logout() {
  try { await api<void>("auth/logout", { method: "POST" }); } finally { await clearTokens(); }
}

export async function hasSession() {
  return Boolean(await SecureStore.getItemAsync(ACCESS_KEY) || await SecureStore.getItemAsync(REFRESH_KEY));
}
