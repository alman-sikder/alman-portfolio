"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft, Loader2 } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121312] text-[#ECE8E1] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#ECE8E1]/15 bg-[#181A18] p-7 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C47D2B]">
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Console</span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-mono text-[#ECE8E1]/65 hover:text-[#ECE8E1]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tour</span>
          </Link>
        </div>

        <h1 className="mt-4 font-serif text-2xl font-medium text-[#ECE8E1]">
          Sign in to Portfolio CMS
        </h1>
        <p className="mt-1 text-xs text-[#ECE8E1]/65">
          HTTP-only signed session. Edits persist to GitHub & Vercel.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#ECE8E1]/70 mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-[#ECE8E1]/15 bg-[#121312] px-3.5 py-2.5 text-sm text-[#ECE8E1] placeholder:text-[#ECE8E1]/30 focus:border-[#C47D2B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] uppercase tracking-wider text-[#ECE8E1]/70 mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-[#ECE8E1]/15 bg-[#121312] px-3.5 py-2.5 text-sm text-[#ECE8E1] placeholder:text-[#ECE8E1]/30 focus:border-[#C47D2B] focus:outline-none"
            />
          </div>

          {error ? (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C47D2B] px-5 py-2.5 text-sm font-medium text-[#121312] hover:bg-[#D58F3D] disabled:opacity-60 transition-colors"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>{loading ? "Verifying..." : "Unlock Admin Panel"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
