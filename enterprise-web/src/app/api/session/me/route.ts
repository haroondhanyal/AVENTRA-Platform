import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";
export async function GET(request: NextRequest) {
  const access = request.cookies.get("aventra_access")?.value;
  if (!access) return NextResponse.json({ detail: "Sign in required." }, { status: 401 });
  try {
    const response = await fetch(`${API_URL}/api/v1/auth/me`, { headers: { Authorization: `Bearer ${access}` }, cache: "no-store" });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch { return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 }); }
}
