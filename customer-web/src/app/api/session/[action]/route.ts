import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
const ACCESS_COOKIE = "aventra_access";
const REFRESH_COOKIE = "aventra_refresh";

type TokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
};

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge,
  };
}

function setSessionCookies(response: NextResponse, tokens: TokenResponse) {
  response.cookies.set(ACCESS_COOKIE, tokens.access_token, cookieOptions(tokens.expires_in));
  response.cookies.set(REFRESH_COOKIE, tokens.refresh_token, cookieOptions(7 * 24 * 60 * 60));
}

function clearSessionCookies(response: NextResponse) {
  response.cookies.set(ACCESS_COOKIE, "", cookieOptions(0));
  response.cookies.set(REFRESH_COOKIE, "", cookieOptions(0));
}

function backendError(message: string, status = 503) {
  return NextResponse.json(
    { error: { code: status === 503 ? "API_UNAVAILABLE" : "AUTH_ERROR", message, details: [] } },
    { status },
  );
}

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params;
  if (!["register", "login", "refresh", "logout"].includes(action)) {
    return backendError("This session action is not available.", 404);
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  let body: unknown;

  if (action === "refresh") {
    if (!refreshToken) return backendError("Your session has expired. Please sign in again.", 401);
    body = { refresh_token: refreshToken };
  } else if (action === "logout") {
    if (!accessToken) {
      const response = NextResponse.json({ ok: true });
      clearSessionCookies(response);
      return response;
    }
  } else {
    body = await request.json().catch(() => null);
  }

  try {
    const backendResponse = await fetch(`${API_URL}/api/v1/auth/${action}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: "no-store",
    });
    if (!backendResponse.ok) {
      const response = NextResponse.json(await backendResponse.json(), { status: backendResponse.status });
      if (action === "refresh" || action === "logout") clearSessionCookies(response);
      return response;
    }

    if (action === "logout") {
      const response = NextResponse.json({ ok: true });
      clearSessionCookies(response);
      return response;
    }

    const result = (await backendResponse.json()) as TokenResponse & { user: unknown };
    const response = NextResponse.json({ user: result.user });
    setSessionCookies(response, result);
    return response;
  } catch {
    return backendError("Could not connect to AVENTRA. Start the central API and try again.");
  }
}
