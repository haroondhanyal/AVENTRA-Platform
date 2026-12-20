import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
  const { action } = await context.params;
  if (action !== "request" && action !== "confirm") return NextResponse.json({ detail: "Action unavailable." }, { status: 404 });
  try {
    const upstream = await fetch(`${API_URL}/api/v1/auth/password-recovery/${action}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: await request.text(), cache: "no-store" });
    return NextResponse.json(await upstream.json(), { status: upstream.status });
  } catch { return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 }); }
}
