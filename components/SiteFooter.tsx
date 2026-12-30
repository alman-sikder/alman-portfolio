import Link from "next/link";
import { Mail, Lock } from "lucide-react";
import type { HeroData } from "@/types/portfolio";
import { WhatsAppLogo } from "./BrandIcons";

interface SiteFooterProps {
  hero: HeroData;
  updatedAt: string;
}

export function SiteFooter({ hero, updatedAt }: SiteFooterProps) {
  return (
    <footer className="bg-[#111211] text-[#EDE8DF]/80 py-12 pb-20 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-xl text-[#EDE8DF]">{hero.name}</p>
          <p className="mt-1 font-mono text-xs text-[#EDE8DF]/55">
            {hero.location} · “{hero.motto}”
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#EDE8DF]/40">
            Data snapshot: {new Date(updatedAt).toISOString().slice(0, 10)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={hero.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#EDE8DF]/20 px-4 py-2 text-xs font-mono text-[#EDE8DF] hover:border-[#25D366] transition-colors"
          >
            <WhatsAppLogo className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`mailto:${hero.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#EDE8DF]/20 px-4 py-2 text-xs font-mono text-[#EDE8DF] hover:border-[#D48C3B] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#D48C3B]" />
            <span>Email</span>
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE8DF]/15 px-3.5 py-2 text-xs font-mono text-[#EDE8DF]/70 hover:text-[#EDE8DF] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
