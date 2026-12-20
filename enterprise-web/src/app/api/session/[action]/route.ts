import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
const ACCESS = "aventra_access";
const REFRESH = "aventra_refresh";
const REMEMBER = "aventra_remember";
type TokenResponse = { access_token: string; refresh_token: string; expires_in: number; user: unknown };
function options(maxAge?: number) { return { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", ...(maxAge === undefined ? {} : { maxAge }) }; }
function clear(response: NextResponse) { response.cookies.set(ACCESS, "", options(0)); response.cookies.set(REFRESH, "", options(0)); response.cookies.set(REMEMBER, "", options(0)); }

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params;
  if (!["login", "register-organizer", "refresh", "logout"].includes(action)) return NextResponse.json({ detail: "Action unavailable." }, { status: 404 });
  const refresh = request.cookies.get(REFRESH)?.value; const access = request.cookies.get(ACCESS)?.value;
  if (action === "refresh" && !refresh) return NextResponse.json({ detail: "Session expired." }, { status: 401 });
  let body: unknown;
  if (action === "refresh") body = { refresh_token: refresh };
  else if (action !== "logout") body = await request.json().catch(() => null);
  try {
    const response = await fetch(`${API_URL}/api/v1/auth/${action}`, { method: "POST", headers: { "Content-Type": "application/json", ...(access ? { Authorization: `Bearer ${access}` } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}), cache: "no-store" });
    if (!response.ok) { const result = NextResponse.json(await response.json(), { status: response.status }); if (action === "refresh") clear(result); return result; }
    if (action === "logout") { const result = NextResponse.json({ ok: true }); clear(result); return result; }
    const tokens = await response.json() as TokenResponse;
    const result = NextResponse.json({ user: tokens.user });
    const remember = action === "refresh" ? request.cookies.get(REMEMBER)?.value === "yes" : (body as { remember_me?: boolean } | null)?.remember_me !== false;
    const lifetime = remember ? 7 * 24 * 60 * 60 : undefined;
    result.cookies.set(ACCESS, tokens.access_token, options(remember ? tokens.expires_in : undefined)); result.cookies.set(REFRESH, tokens.refresh_token, options(lifetime)); result.cookies.set(REMEMBER, remember ? "yes" : "no", options(lifetime));
    return result;
  } catch { return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 }); }
}
