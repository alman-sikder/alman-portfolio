import { NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getAdminSession,
  isSameOriginRequest,
  recordFailedLogin,
  SESSION_COOKIE_NAME,
  verifyAdminCredentials,
} from "@/lib/auth";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json(session, { status: 200 });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many login attempts. Retry in ${limit.retryAfterSeconds ?? 60}s.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim() ?? "";
    const password = body.password ?? "";

    if (!verifyAdminCredentials(email, password)) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    clearFailedLogins(ip);
    const token = createSessionToken(email);
    const response = NextResponse.json({ ok: true, email }, { status: 200 });

    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to process login.",
      },
      { status: 500 }
    );
  }
}
