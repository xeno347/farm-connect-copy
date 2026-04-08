import React from "react";
import { Activity, TrendingUp } from "lucide-react";

export default function DashboardPortal({ company }) {
  const companyName =
    company?.operatorName ||
    company?.organizationName ||
    company?.projectName ||
    company?.name ||
    "Company";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200/70 bg-white/70 p-5 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-900">Dashboard</div>
            <div className="mt-1 text-xs text-slate-600 truncate">
              Overview for {companyName}
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
            <Activity className="h-4 w-4 text-slate-500" />
            Live
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/70 bg-white/70 p-5 shadow-soft backdrop-blur">
          <div className="flex items-center gap-2 text-slate-900">
            <TrendingUp className="h-4 w-4" />
            <div className="text-sm font-semibold">KPIs</div>
          </div>
          <div className="mt-3 text-xs text-slate-600">
            (Legacy portal scaffold — wire KPIs here.)
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/70 bg-white/70 p-5 shadow-soft backdrop-blur">
          <div className="text-sm font-semibold text-slate-900">Quick actions</div>
          <div className="mt-3 text-xs text-slate-600">
            Use the sidebar to open modules.
          </div>
        </div>
      </div>
    </div>
  );
}
