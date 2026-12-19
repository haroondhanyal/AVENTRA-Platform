import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("aventra_access")?.value;
  if (!accessToken) return NextResponse.json({ error: { message: "Sign in to continue" } }, { status: 401 });

  try {
    const response = await fetch(`${API_URL}/api/v1/auth/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ error: { message: "Could not connect to AVENTRA." } }, { status: 503 });
  }
}
