import Link from "next/link";
import { MessageCircle, Mail, Lock } from "lucide-react";
import type { HeroData } from "@/types/portfolio";

interface SiteFooterProps {
  hero: HeroData;
  updatedAt: string;
}

export function SiteFooter({ hero, updatedAt }: SiteFooterProps) {
  return (
    <footer className="bg-[#121312] text-[#ECE8E1]/80 py-12 pb-20 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl text-[#ECE8E1]">{hero.name}</p>
          <p className="mt-1 font-mono text-xs text-[#ECE8E1]/55">
            {hero.location} · “{hero.motto}”
          </p>
          <p className="mt-1 font-mono text-[10px] text-[#ECE8E1]/40">
            Data snapshot: {new Date(updatedAt).toISOString().slice(0, 10)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={hero.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE8E1]/20 px-4 py-2 text-xs font-mono text-[#ECE8E1] hover:border-[#2D4739] hover:bg-[#2D4739]/25 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#C47D2B]" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`mailto:${hero.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE8E1]/20 px-4 py-2 text-xs font-mono text-[#ECE8E1] hover:border-[#C47D2B] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#C47D2B]" />
            <span>Email</span>
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ECE8E1]/15 px-3.5 py-2 text-xs font-mono text-[#ECE8E1]/70 hover:text-[#ECE8E1] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
