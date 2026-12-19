import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
function allowed(path: string[], method: string) {
  const joined = path.join("/");
  if (method === "GET") return ["me", "dashboard", "committees", "applications"].includes(joined) || /^committees\/[^/]+\/applications$/.test(joined);
  if (method === "POST") return joined === "committees" || /^committees\/[^/]+\/submit$/.test(joined);
  if (method === "PUT") return /^committees\/[^/]+$/.test(joined);
  return method === "PATCH" && (joined === "me" || /^applications\/[^/]+$/.test(joined));
}
async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params; const method = request.method;
  if (!allowed(path, method)) return NextResponse.json({ detail: "This API action is unavailable." }, { status: 404 });
  const access = request.cookies.get("aventra_access")?.value;
  if (!access) return NextResponse.json({ detail: "Sign in required." }, { status: 401 });
  try {
    const encoded = path.map(encodeURIComponent).join("/");
    const response = await fetch(`${API_URL}/api/v1/organizer/${encoded}${request.nextUrl.search}`, { method, headers: { Authorization: `Bearer ${access}`, ...(method !== "GET" ? { "Content-Type": "application/json" } : {}) }, ...(method !== "GET" ? { body: await request.text() } : {}), cache: "no-store" });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch { return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 }); }
}
export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
