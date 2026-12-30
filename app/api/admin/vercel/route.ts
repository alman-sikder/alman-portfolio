import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getVercelStatus } from "@/lib/github-vercel";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const status = await getVercelStatus();
    return NextResponse.json(status, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        deployments: [],
        message:
          err instanceof Error ? err.message : "Failed to query Vercel API.",
      },
      { status: 500 }
    );
  }
}
