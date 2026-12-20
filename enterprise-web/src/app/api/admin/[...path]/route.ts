import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
const allowed = (path: string[], method: string) => {
  const joined = path.join("/");
  if (method === "GET") return ["dashboard", "review-queue", "users", "support", "audit", "partner/summary", "finance/summary", "finance/payments"].includes(joined);
  if (method === "POST") return /^committees\/[^/]+\/decision$/.test(joined);
  if (method === "PATCH") return /^users\/[^/]+\/(?:status|roles)$/.test(joined) || /^support\/[^/]+$/.test(joined);
  return false;
};

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  if (!allowed(path, request.method)) return NextResponse.json({ detail: "This API action is unavailable." }, { status: 404 });
  const access = request.cookies.get("aventra_access")?.value;
  if (!access) return NextResponse.json({ detail: "Sign in required." }, { status: 401 });
  try {
    const response = await fetch(`${API_URL}/api/v1/admin/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`, {
      method: request.method,
      headers: { Authorization: `Bearer ${access}`, ...(request.method !== "GET" ? { "Content-Type": "application/json" } : {}) },
      ...(request.method !== "GET" ? { body: await request.text() } : {}),
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 });
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
