import { useTranslations } from "next-intl";
import { FileText, Download, Shield, CheckCircle, AlertTriangle } from "lucide-react";

const MOCK_REPORTS = [
  { domain: "monsite.fr", score: 92, date: "15/01/2025", checks: 6, warnings: 1, criticals: 0 },
  { domain: "api.monsite.fr", score: 78, date: "14/01/2025", checks: 5, warnings: 2, criticals: 0 },
  { domain: "shop.monsite.fr", score: 45, date: "13/01/2025", checks: 3, warnings: 2, criticals: 2 },
];

export default function ReportsPage() {
  const t = useTranslations("reports");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">{t("title")}</h1>
        <p className="text-slate-400 text-sm mt-1">Historique de vos analyses de sécurité</p>
      </div>

      <div className="space-y-4">
        {MOCK_REPORTS.map((report, i) => (
          <div key={i} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-all">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                {/* Score ring */}
                <div className="relative w-14 h-14 shrink-0">
                  <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15" fill="none" stroke="#1e293b" strokeWidth="3" />
                    <circle
                      cx="18" cy="18" r="15" fill="none"
                      stroke={report.score >= 80 ? "#10b981" : report.score >= 60 ? "#f97316" : "#ef4444"}
                      strokeWidth="3"
                      strokeDasharray={`${(report.score / 100) * 94} 94`}
                    />
                  </svg>
                  <span className={`absolute inset-0 flex items-center justify-center text-xs font-black ${
                    report.score >= 80 ? "text-emerald-400" : report.score >= 60 ? "text-orange-400" : "text-red-400"
                  }`}>
                    {report.score}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-white mb-1">{report.domain}</div>
                  <div className="text-xs text-slate-500">{t("generated")} {report.date}</div>
                  <div className="flex gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-emerald-400">
                      <CheckCircle size={11} /> {report.checks} OK
                    </span>
                    <span className="flex items-center gap-1 text-xs text-orange-400">
                      <AlertTriangle size={11} /> {report.warnings}
                    </span>
                    {report.criticals > 0 && (
                      <span className="flex items-center gap-1 text-xs text-red-400">
                        <Shield size={11} /> {report.criticals}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-500 transition-all text-sm font-medium">
                <Download size={15} />
                {t("export")}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Confidential notice */}
      <div className="mt-8 flex items-center gap-3 p-4 rounded-xl border border-slate-800 bg-slate-900/30">
        <FileText size={18} className="text-slate-500 shrink-0" />
        <p className="text-xs text-slate-500">{t("confidential")} — CyberGuard © 2025</p>
      </div>
    </div>
  );
}
