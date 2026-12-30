"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Save,
  UploadCloud,
  Undo2,
  Redo2,
  RotateCcw,
  Eye,
  X,
  Plus,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Search,
  LogOut,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Code2,
} from "lucide-react";
import type {
  PortfolioData,
  Venture,
  Publication,
  HonorItem,
  EducationItem,
  ClubItem,
  ReferenceItem,
  CapabilityItem,
  LedgerPage,
} from "@/types/portfolio";
import { WalkingTourClient } from "./WalkingTourClient";

interface AdminDashboardClientProps {
  initialData: PortfolioData;
  adminEmail: string;
}

type SectionTab =
  | "hero"
  | "chapters"
  | "ventures"
  | "publications"
  | "honors"
  | "education"
  | "clubs"
  | "references"
  | "capabilities"
  | "ledger"
  | "predictor"
  | "json";

interface VercelDeployItem {
  uid: string;
  name: string;
  url: string;
  state: string;
  createdAt: number;
  target?: string;
}

const TABS: { id: SectionTab; label: string }[] = [
  { id: "hero", label: "Hero & Collar" },
  { id: "chapters", label: "4 Chapters" },
  { id: "ventures", label: "Ventures" },
  { id: "publications", label: "Publications" },
  { id: "honors", label: "Honors" },
  { id: "education", label: "Education" },
  { id: "clubs", label: "Clubs" },
  { id: "references", label: "References" },
  { id: "capabilities", label: "Capabilities" },
  { id: "ledger", label: "Field Ledger" },
  { id: "predictor", label: "Predictor" },
  { id: "json", label: "JSON Inspector" },
];

function reorder<T>(arr: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function AdminDashboardClient({
  initialData,
  adminEmail,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [savedSnapshot, setSavedSnapshot] = useState<PortfolioData>(initialData);
  const [draft, setDraft] = useState<PortfolioData>(initialData);
  const [past, setPast] = useState<PortfolioData[]>([]);
  const [future, setFuture] = useState<PortfolioData[]>([]);

  const [activeTab, setActiveTab] = useState<SectionTab>("hero");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);

  const [jsonText, setJsonText] = useState(() =>
    JSON.stringify(initialData, null, 2)
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  const [commitMessage, setCommitMessage] = useState(
    "chore(portfolio): update content via /admin"
  );
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
    link?: string;
  } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const [vercelDeployments, setVercelDeployments] = useState<
    VercelDeployItem[]
  >([]);
  const [vercelNote, setVercelNote] = useState<string | null>(null);

  const applyDraft = (next: PortfolioData) => {
    setPast((prev) => [...prev.slice(-29), draft]);
    setFuture([]);
    setDraft(next);
    setJsonText(JSON.stringify(next, null, 2));
    setJsonError(null);
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [draft, ...f]);
    setDraft(prev);
    setJsonText(JSON.stringify(prev, null, 2));
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, draft]);
    setDraft(next);
    setJsonText(JSON.stringify(next, null, 2));
  };

  const handleReset = () => {
    applyDraft(savedSnapshot);
    setStatusBanner({
      type: "success",
      text: "Reverted draft to last saved state.",
    });
  };

  const handleSaveLocal = async () => {
    setBusy("save");
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        savedLocally?: boolean;
        error?: string;
      };
      if (!res.ok) {
        setStatusBanner({
          type: "error",
          text: data.error || "Failed to save draft.",
        });
      } else {
        setSavedSnapshot(draft);
        setStatusBanner({
          type: "success",
          text: data.savedLocally
            ? "Saved to local data/portfolio.json."
            : "Validated payload (serverless FS is read-only; use Publish to GitHub to persist).",
        });
      }
    } catch {
      setStatusBanner({ type: "error", text: "Network error while saving." });
    } finally {
      setBusy(null);
    }
  };

  const handlePublishGitHub = async () => {
    setBusy("publish");
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          portfolio: draft,
          commitMessage,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        commitSha?: string;
        commitUrl?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusBanner({
          type: "error",
          text: data.error || "GitHub publish failed.",
        });
      } else {
        setSavedSnapshot(draft);
        setStatusBanner({
          type: "success",
          text: `Committed to GitHub (${data.commitSha?.slice(0, 7) ?? "ok"}). Vercel will auto-deploy if linked.`,
          link: data.commitUrl,
        });
      }
    } catch {
      setStatusBanner({
        type: "error",
        text: "Network error during GitHub publish.",
      });
    } finally {
      setBusy(null);
    }
  };

  const handleRefreshVercel = async () => {
    setBusy("vercel");
    try {
      const res = await fetch("/api/admin/vercel");
      const data = (await res.json()) as {
        ok: boolean;
        deployments: VercelDeployItem[];
        message?: string;
      };
      setVercelDeployments(data.deployments ?? []);
      setVercelNote(
        data.message ||
          (data.deployments?.length
            ? `Loaded ${data.deployments.length} recent deployments.`
            : "No deployments found for current token/project.")
      );
    } catch {
      setVercelNote("Failed to reach Vercel API.");
    } finally {
      setBusy(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const matchesQuery = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return () => true;
    return (obj: unknown) => JSON.stringify(obj).toLowerCase().includes(q);
  }, [searchQuery]);

  const inputClass =
    "w-full rounded-xl border border-[#ECE8E1]/15 bg-[#121312] px-3 py-2 text-xs sm:text-sm text-[#ECE8E1] focus:border-[#C47D2B] focus:outline-none";
  const labelClass =
    "block font-mono text-[10px] uppercase tracking-wider text-[#ECE8E1]/60 mb-1";

  return (
    <div className="min-h-screen bg-[#121312] text-[#ECE8E1]">
      {/* Top Control Header */}
      <header className="sticky top-0 z-30 border-b border-[#ECE8E1]/12 bg-[#121312]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[#C47D2B]">
              ALMAN.CMS
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-[#ECE8E1]/50">
              {adminEmail}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={past.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#ECE8E1]/15 px-2.5 py-1.5 text-xs font-mono disabled:opacity-35 hover:border-[#C47D2B]"
              title="Undo"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Undo</span>
            </button>

            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#ECE8E1]/15 px-2.5 py-1.5 text-xs font-mono disabled:opacity-35 hover:border-[#C47D2B]"
              title="Redo"
            >
              <Redo2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Redo</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-[#ECE8E1]/15 px-2.5 py-1.5 text-xs font-mono hover:border-[#C47D2B]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2D4739] bg-[#2D4739]/25 px-3 py-1.5 text-xs font-mono text-[#ECE8E1] hover:bg-[#2D4739]/45"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Live Preview</span>
            </button>

            <button
              type="button"
              onClick={handleSaveLocal}
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE8E1]/20 bg-[#1A1C1A] px-3 py-1.5 text-xs font-mono hover:border-[#C47D2B]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{busy === "save" ? "Saving..." : "Save Draft"}</span>
            </button>

            <button
              type="button"
              onClick={handlePublishGitHub}
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C47D2B] px-3.5 py-1.5 text-xs font-mono font-semibold text-[#121312] hover:bg-[#D58F3D]"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>
                {busy === "publish" ? "Publishing..." : "Publish to GitHub"}
              </span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-lg border border-[#ECE8E1]/15 px-2.5 py-1.5 text-xs font-mono text-[#ECE8E1]/75 hover:text-[#ECE8E1]"
            >
              <span>Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-[#ECE8E1]/15 px-2.5 py-1.5 text-xs font-mono text-[#ECE8E1]/65 hover:text-red-300"
              title="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-6">
        {/* Status Banner */}
        {statusBanner ? (
          <div
            className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 text-xs font-mono ${
              statusBanner.type === "success"
                ? "border-[#2D4739] bg-[#2D4739]/20 text-[#ECE8E1]"
                : "border-red-500/40 bg-red-500/15 text-red-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {statusBanner.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 text-[#2D4739]" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-400" />
              )}
              <span>{statusBanner.text}</span>
              {statusBanner.link ? (
                <a
                  href={statusBanner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#C47D2B] ml-2"
                >
                  View Commit
                </a>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="p-1 opacity-70 hover:opacity-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : null}

        {/* GitHub Commit Message + Vercel Deployment Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 rounded-2xl border border-[#ECE8E1]/12 bg-[#181A18] p-4">
            <label className={labelClass}>GitHub Commit Message</label>
            <input
              type="text"
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#ECE8E1]/12 bg-[#181A18] p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#ECE8E1]/60">
                  Vercel Deployment Monitor
                </p>
                <p className="text-xs text-[#ECE8E1]/75 mt-0.5">
                  {vercelNote ?? "Click refresh to inspect latest deployments."}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefreshVercel}
                disabled={busy === "vercel"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE8E1]/20 px-3 py-1.5 text-xs font-mono hover:border-[#C47D2B]"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    busy === "vercel" ? "animate-spin" : ""
                  }`}
                />
                <span>Check Status</span>
              </button>
            </div>
            {vercelDeployments.length > 0 ? (
              <div className="mt-3 space-y-1.5 max-h-28 overflow-y-auto">
                {vercelDeployments.map((d) => (
                  <div
                    key={d.uid}
                    className="flex items-center justify-between text-[11px] font-mono border-t border-[#ECE8E1]/8 pt-1.5"
                  >
                    <span className="truncate max-w-[55%]">{d.name}</span>
                    <span
                      className={
                        d.state === "READY"
                          ? "text-emerald-400"
                          : d.state === "ERROR"
                          ? "text-red-400"
                          : "text-[#C47D2B]"
                      }
                    >
                      {d.state}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Search & Section Tabs */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-mono transition-colors ${
                  activeTab === t.id
                    ? "bg-[#ECE8E1] text-[#121312] font-semibold"
                    : "border border-[#ECE8E1]/15 text-[#ECE8E1]/70 hover:text-[#ECE8E1]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#ECE8E1]/45 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter items..."
              className="w-full rounded-full border border-[#ECE8E1]/15 bg-[#181A18] pl-8 pr-3 py-1.5 text-xs text-[#ECE8E1] focus:border-[#C47D2B] focus:outline-none"
            />
          </div>
        </div>

        {/* Active Tab Editor */}
        <div className="rounded-3xl border border-[#ECE8E1]/12 bg-[#181A18] p-5 sm:p-6">
          {activeTab === "hero" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Name</label>
                <input
                  className={inputClass}
                  value={draft.hero.name}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, name: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Role Line</label>
                <input
                  className={inputClass}
                  value={draft.hero.roleLine}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, roleLine: e.target.value },
                    })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Headline</label>
                <input
                  className={inputClass}
                  value={draft.hero.headline}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, headline: e.target.value },
                    })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Subheadline</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.hero.subheadline}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, subheadline: e.target.value },
                    })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Bio</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  value={draft.hero.bio}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, bio: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  className={inputClass}
                  value={draft.hero.email}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, email: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>WhatsApp URL</label>
                <input
                  className={inputClass}
                  value={draft.hero.whatsappUrl}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, whatsappUrl: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Portrait Path</label>
                <input
                  className={inputClass}
                  value={draft.hero.portraitPath}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: { ...draft.hero, portraitPath: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Collar Card ID Code</label>
                <input
                  className={inputClass}
                  value={draft.hero.collarCard.idCode}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: {
                        ...draft.hero,
                        collarCard: {
                          ...draft.hero.collarCard,
                          idCode: e.target.value,
                        },
                      },
                    })
                  }
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Collar Card Status Note</label>
                <input
                  className={inputClass}
                  value={draft.hero.collarCard.statusNote}
                  onChange={(e) =>
                    applyDraft({
                      ...draft,
                      hero: {
                        ...draft.hero,
                        collarCard: {
                          ...draft.hero.collarCard,
                          statusNote: e.target.value,
                        },
                      },
                    })
                  }
                />
              </div>
            </div>
          ) : null}

          {activeTab === "chapters" ? (
            <div className="space-y-6">
              {draft.chapters.filter(matchesQuery).map((ch, idx) => (
                <div
                  key={ch.id}
                  className="rounded-2xl border border-[#ECE8E1]/12 bg-[#121312] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C47D2B]">
                      Chapter {ch.number} ({ch.eraTheme})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass}>Title</label>
                      <input
                        className={inputClass}
                        value={ch.title}
                        onChange={(e) => {
                          const chapters = [...draft.chapters];
                          chapters[idx] = { ...ch, title: e.target.value };
                          applyDraft({ ...draft, chapters });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Subtitle</label>
                      <input
                        className={inputClass}
                        value={ch.subtitle}
                        onChange={(e) => {
                          const chapters = [...draft.chapters];
                          chapters[idx] = { ...ch, subtitle: e.target.value };
                          applyDraft({ ...draft, chapters });
                        }}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass}>Summary</label>
                      <textarea
                        rows={3}
                        className={inputClass}
                        value={ch.summary}
                        onChange={(e) => {
                          const chapters = [...draft.chapters];
                          chapters[idx] = { ...ch, summary: e.target.value };
                          applyDraft({ ...draft, chapters });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {activeTab === "ventures" ? (
            <ArrayCrudSection<Venture>
              title="Ventures"
              items={draft.ventures}
              matchesQuery={matchesQuery}
              onChange={(ventures) => applyDraft({ ...draft, ventures })}
              createNew={() => ({
                id: `v-${Date.now()}`,
                name: "New Venture",
                roleTag: "Category",
                funnelStage: "Core Engine",
                platformUrl: "https://example.com",
                platformLabel: "Open Platform",
                investorCopy: {
                  thesis: "Thesis summary",
                  mechanics: "Operational mechanics",
                  signal: "Traction signal",
                },
                studentCopy: {
                  offer: "What users receive",
                  outcome: "Expected outcome",
                  format: "Delivery format",
                },
              })}
              renderItem={(v, idx, updateItem) => (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input
                      className={inputClass}
                      value={v.name}
                      onChange={(e) => updateItem(idx, { ...v, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Role Tag</label>
                    <input
                      className={inputClass}
                      value={v.roleTag}
                      onChange={(e) =>
                        updateItem(idx, { ...v, roleTag: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Platform URL</label>
                    <input
                      className={inputClass}
                      value={v.platformUrl ?? ""}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...v,
                          platformUrl: e.target.value || undefined,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Community URL</label>
                    <input
                      className={inputClass}
                      value={v.communityUrl ?? ""}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...v,
                          communityUrl: e.target.value || undefined,
                        })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Investor Thesis</label>
                    <input
                      className={inputClass}
                      value={v.investorCopy.thesis}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...v,
                          investorCopy: {
                            ...v.investorCopy,
                            thesis: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Student Offer</label>
                    <input
                      className={inputClass}
                      value={v.studentCopy.offer}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...v,
                          studentCopy: {
                            ...v.studentCopy,
                            offer: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "publications" ? (
            <ArrayCrudSection<Publication>
              title="Publications"
              items={draft.publications}
              matchesQuery={matchesQuery}
              onChange={(publications) => applyDraft({ ...draft, publications })}
              createNew={() => ({
                id: `pub-${Date.now()}`,
                title: "New Research Paper",
                venue: "Journal / Conference",
                contributions: "Author, Analyst",
                summary: "Short abstract.",
              })}
              renderItem={(pub, idx, updateItem) => (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={pub.title}
                      onChange={(e) =>
                        updateItem(idx, { ...pub, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Venue</label>
                    <input
                      className={inputClass}
                      value={pub.venue}
                      onChange={(e) =>
                        updateItem(idx, { ...pub, venue: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Paper URL (optional)</label>
                    <input
                      className={inputClass}
                      value={pub.paperUrl ?? ""}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...pub,
                          paperUrl: e.target.value || undefined,
                        })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Summary</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={pub.summary}
                      onChange={(e) =>
                        updateItem(idx, { ...pub, summary: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "honors" ? (
            <ArrayCrudSection<HonorItem>
              title="Honors"
              items={draft.honors}
              matchesQuery={matchesQuery}
              onChange={(honors) => applyDraft({ ...draft, honors })}
              createNew={() => ({
                id: `h-${Date.now()}`,
                title: "New Competition",
                award: "Finalist",
                scope: "National",
                year: "2026",
              })}
              renderItem={(h, idx, updateItem) => (
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={h.title}
                      onChange={(e) =>
                        updateItem(idx, { ...h, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Award</label>
                    <input
                      className={inputClass}
                      value={h.award}
                      onChange={(e) =>
                        updateItem(idx, { ...h, award: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Scope</label>
                    <input
                      className={inputClass}
                      value={h.scope}
                      onChange={(e) =>
                        updateItem(idx, { ...h, scope: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Year</label>
                    <input
                      className={inputClass}
                      value={h.year}
                      onChange={(e) =>
                        updateItem(idx, { ...h, year: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "education" ? (
            <ArrayCrudSection<EducationItem>
              title="Education"
              items={draft.education}
              matchesQuery={matchesQuery}
              onChange={(education) => applyDraft({ ...draft, education })}
              createNew={() => ({
                id: `edu-${Date.now()}`,
                institution: "Institution Name",
                degree: "Degree",
                period: "2025",
                result: "GPA 5.00",
                location: "Dhaka",
              })}
              renderItem={(edu, idx, updateItem) => (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Institution</label>
                    <input
                      className={inputClass}
                      value={edu.institution}
                      onChange={(e) =>
                        updateItem(idx, { ...edu, institution: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Degree</label>
                    <input
                      className={inputClass}
                      value={edu.degree}
                      onChange={(e) =>
                        updateItem(idx, { ...edu, degree: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Period</label>
                    <input
                      className={inputClass}
                      value={edu.period}
                      onChange={(e) =>
                        updateItem(idx, { ...edu, period: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Result</label>
                    <input
                      className={inputClass}
                      value={edu.result}
                      onChange={(e) =>
                        updateItem(idx, { ...edu, result: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "clubs" ? (
            <ArrayCrudSection<ClubItem>
              title="Clubs & Societies"
              items={draft.clubs}
              matchesQuery={matchesQuery}
              onChange={(clubs) => applyDraft({ ...draft, clubs })}
              createNew={() => ({
                id: `c-${Date.now()}`,
                organization: "Society Name",
                position: "Member",
                period: "2026",
              })}
              renderItem={(club, idx, updateItem) => (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={labelClass}>Organization</label>
                    <input
                      className={inputClass}
                      value={club.organization}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...club,
                          organization: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Position</label>
                    <input
                      className={inputClass}
                      value={club.position}
                      onChange={(e) =>
                        updateItem(idx, { ...club, position: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Period</label>
                    <input
                      className={inputClass}
                      value={club.period}
                      onChange={(e) =>
                        updateItem(idx, { ...club, period: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "references" ? (
            <ArrayCrudSection<ReferenceItem>
              title="References"
              items={draft.references}
              matchesQuery={matchesQuery}
              onChange={(references) => applyDraft({ ...draft, references })}
              createNew={() => ({
                id: `ref-${Date.now()}`,
                name: "Professor Name",
                title: "Title",
                affiliation: "Department / University",
                email: "email@example.com",
              })}
              renderItem={(r, idx, updateItem) => (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Name</label>
                    <input
                      className={inputClass}
                      value={r.name}
                      onChange={(e) =>
                        updateItem(idx, { ...r, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      className={inputClass}
                      value={r.email}
                      onChange={(e) =>
                        updateItem(idx, { ...r, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={r.title}
                      onChange={(e) =>
                        updateItem(idx, { ...r, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Affiliation</label>
                    <input
                      className={inputClass}
                      value={r.affiliation}
                      onChange={(e) =>
                        updateItem(idx, { ...r, affiliation: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "capabilities" ? (
            <ArrayCrudSection<CapabilityItem>
              title="Capabilities"
              items={draft.capabilities}
              matchesQuery={matchesQuery}
              onChange={(capabilities) => applyDraft({ ...draft, capabilities })}
              createNew={() => ({
                id: `cap-${Date.now()}`,
                category: "AI / ML & Automation",
                title: "New Capability",
                description: "Describe the scope.",
                deliverables: ["Deliverable 1"],
                whatsappPrefill: "Hi Alman, let us discuss this capability.",
              })}
              renderItem={(cap, idx, updateItem) => (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={cap.title}
                      onChange={(e) =>
                        updateItem(idx, { ...cap, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Category</label>
                    <input
                      className={inputClass}
                      value={cap.category}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...cap,
                          category: e.target.value as CapabilityItem["category"],
                        })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea
                      rows={2}
                      className={inputClass}
                      value={cap.description}
                      onChange={(e) =>
                        updateItem(idx, { ...cap, description: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "ledger" ? (
            <ArrayCrudSection<LedgerPage>
              title="Field Ledger Pages"
              items={draft.ledgerPages}
              matchesQuery={matchesQuery}
              onChange={(ledgerPages) => applyDraft({ ...draft, ledgerPages })}
              createNew={() => ({
                id: `lp-${Date.now()}`,
                pageNumber: String(draft.ledgerPages.length + 1).padStart(2, "0"),
                title: "New Entry",
                subtitle: "Observational subtitle",
                paragraphs: ["Write grounded prose here."],
                fieldNote: "Rule of thumb.",
              })}
              renderItem={(lp, idx, updateItem) => (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Page Number</label>
                    <input
                      className={inputClass}
                      value={lp.pageNumber}
                      onChange={(e) =>
                        updateItem(idx, { ...lp, pageNumber: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Title</label>
                    <input
                      className={inputClass}
                      value={lp.title}
                      onChange={(e) =>
                        updateItem(idx, { ...lp, title: e.target.value })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Paragraphs (one per blank-line block)
                    </label>
                    <textarea
                      rows={4}
                      className={inputClass}
                      value={lp.paragraphs.join("\n\n")}
                      onChange={(e) =>
                        updateItem(idx, {
                          ...lp,
                          paragraphs: e.target.value
                            .split(/\n\n+/)
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelClass}>Field Note</label>
                    <input
                      className={inputClass}
                      value={lp.fieldNote}
                      onChange={(e) =>
                        updateItem(idx, { ...lp, fieldNote: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}
            />
          ) : null}

          {activeTab === "predictor" ? (
            <div className="space-y-4">
              <p className="text-xs text-[#ECE8E1]/75">
                Edit Trajectory Predictor horizons, constraints, and pathways
                directly below or in the JSON Inspector.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#ECE8E1]/12 bg-[#121312] p-4">
                  <p className="font-mono text-xs text-[#C47D2B] mb-2">
                    Horizons ({draft.predictor.horizons.length})
                  </p>
                  {draft.predictor.horizons.map((h, i) => (
                    <input
                      key={h.id}
                      className={`${inputClass} mb-2`}
                      value={h.label}
                      onChange={(e) => {
                        const horizons = [...draft.predictor.horizons];
                        horizons[i] = { ...h, label: e.target.value };
                        applyDraft({
                          ...draft,
                          predictor: { ...draft.predictor, horizons },
                        });
                      }}
                    />
                  ))}
                </div>
                <div className="rounded-xl border border-[#ECE8E1]/12 bg-[#121312] p-4">
                  <p className="font-mono text-xs text-[#C47D2B] mb-2">
                    Constraints ({draft.predictor.constraints.length})
                  </p>
                  {draft.predictor.constraints.map((c, i) => (
                    <input
                      key={c.id}
                      className={`${inputClass} mb-2`}
                      value={c.label}
                      onChange={(e) => {
                        const constraints = [...draft.predictor.constraints];
                        constraints[i] = { ...c, label: e.target.value };
                        applyDraft({
                          ...draft,
                          predictor: { ...draft.predictor, constraints },
                        });
                      }}
                    />
                  ))}
                </div>
                <div className="rounded-xl border border-[#ECE8E1]/12 bg-[#121312] p-4">
                  <p className="font-mono text-xs text-[#C47D2B] mb-2">
                    Pathways ({draft.predictor.pathways.length})
                  </p>
                  {draft.predictor.pathways.map((p, i) => (
                    <input
                      key={p.id}
                      className={`${inputClass} mb-2`}
                      value={p.label}
                      onChange={(e) => {
                        const pathways = [...draft.predictor.pathways];
                        pathways[i] = { ...p, label: e.target.value };
                        applyDraft({
                          ...draft,
                          predictor: { ...draft.predictor, pathways },
                        });
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === "json" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#C47D2B]">
                  <Code2 className="w-4 h-4" />
                  <span>Raw data/portfolio.json Inspector</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const parsed = JSON.parse(jsonText) as PortfolioData;
                      if (!parsed.hero || !Array.isArray(parsed.ventures)) {
                        setJsonError(
                          "Missing required top-level fields (hero, ventures, etc.)."
                        );
                        return;
                      }
                      applyDraft(parsed);
                      setStatusBanner({
                        type: "success",
                        text: "Applied valid JSON to editing draft.",
                      });
                    } catch (err) {
                      setJsonError(
                        err instanceof Error ? err.message : "Invalid JSON syntax."
                      );
                    }
                  }}
                  className="rounded-lg bg-[#2D4739] px-3.5 py-1.5 text-xs font-mono text-[#ECE8E1] hover:bg-[#3A5A48]"
                >
                  Validate & Apply JSON
                </button>
              </div>
              {jsonError ? (
                <div className="rounded-xl border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs font-mono text-red-200">
                  {jsonError}
                </div>
              ) : null}
              <textarea
                rows={22}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                className="w-full rounded-xl border border-[#ECE8E1]/15 bg-[#121312] p-4 font-mono text-xs text-[#ECE8E1] focus:border-[#C47D2B] focus:outline-none"
              />
            </div>
          ) : null}
        </div>
      </div>

      {/* Live Preview Drawer */}
      {previewOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl h-full overflow-y-auto bg-[#F4EFE6] shadow-2xl">
            <div className="sticky top-0 z-50 flex items-center justify-between bg-[#181512] px-4 py-2.5 text-[#F7F3EB]">
              <span className="font-mono text-xs">
                LIVE DRAFT PREVIEW (UNPUBLISHED)
              </span>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="inline-flex items-center gap-1 rounded-full bg-[#C47D2B] px-3 py-1 text-xs font-mono text-[#121312]"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close Preview</span>
              </button>
            </div>
            <WalkingTourClient data={draft} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface ArrayCrudSectionProps<T extends { id: string }> {
  title: string;
  items: T[];
  matchesQuery: (obj: unknown) => boolean;
  onChange: (next: T[]) => void;
  createNew: () => T;
  renderItem: (
    item: T,
    idx: number,
    updateItem: (idx: number, next: T) => void
  ) => React.ReactNode;
}

function ArrayCrudSection<T extends { id: string }>({
  title,
  items,
  matchesQuery,
  onChange,
  createNew,
  renderItem,
}: ArrayCrudSectionProps<T>) {
  const updateItem = (idx: number, next: T) => {
    const copy = [...items];
    copy[idx] = next;
    onChange(copy);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl text-[#ECE8E1]">
          {title} ({items.length})
        </h2>
        <button
          type="button"
          onClick={() => onChange([...items, createNew()])}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#2D4739] px-3.5 py-1.5 text-xs font-mono text-[#ECE8E1] hover:bg-[#3A5A48]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Item</span>
        </button>
      </div>

      {items.map((item, idx) => {
        if (!matchesQuery(item)) return null;
        return (
          <div
            key={item.id}
            className="rounded-2xl border border-[#ECE8E1]/12 bg-[#121312] p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-[#ECE8E1]/10 pb-2">
              <span className="font-mono text-[11px] text-[#ECE8E1]/50">
                #{idx + 1} · {item.id}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onChange(reorder(items, idx, -1))}
                  disabled={idx === 0}
                  className="p-1 rounded hover:bg-[#ECE8E1]/10 disabled:opacity-30"
                  title="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(reorder(items, idx, 1))}
                  disabled={idx === items.length - 1}
                  className="p-1 rounded hover:bg-[#ECE8E1]/10 disabled:opacity-30"
                  title="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const dup = { ...item, id: `${item.id}-copy-${Date.now()}` };
                    const copy = [...items];
                    copy.splice(idx + 1, 0, dup);
                    onChange(copy);
                  }}
                  className="p-1 rounded hover:bg-[#ECE8E1]/10"
                  title="Duplicate"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                  className="p-1 rounded text-red-400 hover:bg-red-500/15"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            {renderItem(item, idx, updateItem)}
          </div>
        );
      })}
    </div>
  );
}
