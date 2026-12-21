import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
const SAFE_GET_ROUTES = new Set([
  "committees",
  "me/memberships",
  "me/payments",
  "me/payouts",
  "me/notifications",
  "me/notification-preferences",
  "me/support/tickets",
  "countries",
  "locations",
]);

function error(message: string, status: number) {
  return NextResponse.json({ error: { code: "API_ERROR", message, details: [] } }, { status });
}

async function proxy(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const apiPath = path.join("/");
  const method = request.method;
  const allowed =
    (method === "GET" && (SAFE_GET_ROUTES.has(apiPath) || apiPath.startsWith("committees/"))) ||
    (method === "PATCH" && (apiPath === "auth/me" || apiPath === "me/notification-preferences")) ||
    (method === "POST" && (apiPath === "support/tickets" || apiPath === "me/password" || /^committees\/[^/]+\/applications$/.test(apiPath)));
  if (!allowed) return error("This API action is not available.", 404);

  const accessToken = request.cookies.get("aventra_access")?.value;
  const isPublicCommitteeSearch = method === "GET" && (apiPath === "committees" || apiPath.startsWith("committees/"));
  if (!accessToken && !isPublicCommitteeSearch) return error("Sign in to continue.", 401);

  const query = request.nextUrl.search;
  try {
    const response = await fetch(`${API_URL}/api/v1/${apiPath}${query}`, {
      method,
      headers: {
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(method === "POST" || method === "PATCH" ? { "Content-Type": "application/json" } : {}),
      },
      ...(method === "POST" || method === "PATCH" ? { body: await request.text() } : {}),
      cache: "no-store",
    });
    if (response.status === 204) return new NextResponse(null, { status: 204 });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return error("Could not connect to AVENTRA. Check that the central API is running.", 503);
  }
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
