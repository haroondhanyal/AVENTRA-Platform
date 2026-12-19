import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.AVENTRA_API_URL ?? "http://127.0.0.1:8000";

export async function GET(request: NextRequest) {
  const access = request.cookies.get("aventra_access")?.value;
  if (!access) return NextResponse.json({ detail: "Sign in required." }, { status: 401 });
  try {
    const response = await fetch(`${API_URL}/api/v1/admin/finance/export.csv`, {
      headers: { Authorization: `Bearer ${access}` }, cache: "no-store",
    });
    return new NextResponse(await response.text(), {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("Content-Type") ?? "text/csv; charset=utf-8",
        "Content-Disposition": response.headers.get("Content-Disposition") ?? "attachment; filename=aventra-payment-records.csv",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ detail: "Could not connect to AVENTRA API." }, { status: 503 });
  }
}
