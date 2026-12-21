export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const endpoint = `/api/customer/${path.replace(/^\//, "")}`;
  const request = () => fetch(endpoint, {
    ...init,
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
    cache: "no-store",
  });
  let response = await request();

  if (response.status === 401) {
    const refreshed = await fetch("/api/session/refresh", { method: "POST" });
    if (refreshed.ok) response = await request();
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { error?: { message?: string }; detail?: string }
      | null;
    throw new ApiError(body?.error?.message ?? body?.detail ?? "Something went wrong. Please try again.", response.status);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export async function currentUser<T>(): Promise<T | null> {
  const response = await fetch("/api/session/me", { cache: "no-store" });
  if (response.status === 401) return null;
  if (!response.ok) throw new ApiError("Could not load your account.", response.status);
  return (await response.json()) as T;
}
