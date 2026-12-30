import { NextResponse } from "next/server";
import { getAdminSession, isSameOriginRequest } from "@/lib/auth";
import {
  getPortfolioData,
  savePortfolioDataLocal,
  validatePortfolioData,
} from "@/lib/portfolio";

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getPortfolioData();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load portfolio data.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validation = validatePortfolioData(body);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error ?? "Invalid portfolio schema." },
        { status: 400 }
      );
    }

    let savedLocally = false;
    try {
      await savePortfolioDataLocal(validation.data);
      savedLocally = true;
    } catch {
      // Production serverless environments (e.g. Vercel) have a read-only FS.
      savedLocally = false;
    }

    return NextResponse.json(
      {
        ok: true,
        savedLocally,
        updatedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to save portfolio data.",
      },
      { status: 500 }
    );
  }
}
