import { Suspense } from "react";
import { getPortfolioData } from "@/lib/portfolio";
import { WalkingTourClient } from "@/components/WalkingTourClient";

async function PortfolioContent() {
  const data = await getPortfolioData();
  return <WalkingTourClient data={data} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F4EFE6] font-mono text-xs text-[#2A241E]">
          Loading Walking Tour...
        </div>
      }
    >
      <PortfolioContent />
    </Suspense>
  );
}
