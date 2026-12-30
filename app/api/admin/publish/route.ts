import { NextResponse } from "next/server";
import { getAdminSession, isSameOriginRequest } from "@/lib/auth";
import { commitPortfolioToGitHub } from "@/lib/github-vercel";
import { savePortfolioDataLocal, validatePortfolioData } from "@/lib/portfolio";
import type { PortfolioData } from "@/types/portfolio";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      portfolio?: unknown;
      commitMessage?: string;
    };

    const validation = validatePortfolioData(body.portfolio);
    if (!validation.valid || !validation.data) {
      return NextResponse.json(
        { error: validation.error ?? "Invalid portfolio schema." },
        { status: 400 }
      );
    }

    const stamped: PortfolioData = {
      ...validation.data,
      updatedAt: new Date().toISOString(),
    };

    try {
      await savePortfolioDataLocal(stamped);
    } catch {
      // Ignore read-only filesystem in production
    }

    const jsonString = JSON.stringify(stamped, null, 2) + "\n";
    const ghResult = await commitPortfolioToGitHub(
      jsonString,
      body.commitMessage?.trim() ||
        "chore(portfolio): publish updates via /admin"
    );

    if (!ghResult.ok) {
      return NextResponse.json(
        {
          error: ghResult.message,
          conflict: ghResult.conflict ?? false,
        },
        { status: ghResult.status || 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: ghResult.message,
        commitSha: ghResult.commitSha,
        commitUrl: ghResult.commitUrl,
        updatedAt: stamped.updatedAt,
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to publish to GitHub.",
      },
      { status: 500 }
    );
  }
}
