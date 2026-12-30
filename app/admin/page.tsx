import { Suspense } from "react";
import { getAdminSession } from "@/lib/auth";
import { getPortfolioData } from "@/lib/portfolio";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

async function AdminGate() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return <AdminLoginForm />;
  }

  const data = await getPortfolioData();
  return (
    <AdminDashboardClient
      initialData={data}
      adminEmail={session.email ?? "admin"}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#121312] font-mono text-xs text-[#ECE8E1]">
          Loading Admin Console...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
