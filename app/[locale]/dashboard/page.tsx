import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Plus, Globe, Shield, AlertTriangle, TrendingUp, CheckCircle, Clock } from "lucide-react";

const MOCK_DOMAINS = [
  { domain: "monsite.fr", score: 92, status: "ok", lastScan: 15, issues: 0 },
  { domain: "api.monsite.fr", score: 78, status: "warn", lastScan: 120, issues: 2 },
  { domain: "shop.monsite.fr", score: 45, status: "critical", lastScan: 240, issues: 5 },
  { domain: "blog.monsite.fr", score: 88, status: "ok", lastScan: 30, issues: 1 },
];

export default function DashboardPage() {
  const t = useTranslations("dashboard");

  const stats = [
    { label: t("stat_domains"), value: "4", icon: Globe, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { label: t("stat_score"), value: "75.8", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: t("stat_critical"), value: "1", icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10" },
    { label: t("stat_alerts"), value: "3", icon: Shield, color: "text-orange-400", bg: "bg-orange-500/10" },
  ];

  const getScoreColor = (score: number) =>
    score >= 80 ? "text-emerald-400" : score >= 60 ? "text-orange-400" : "text-red-400";

  const getStatusBadge = (status: string) => {
    if (status === "ok") return <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Sécurisé</span>;
    if (status === "warn") return <span className="px-2 py-0.5 rounded-full text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20">Attention</span>;
    return <span className="px-2 py-0.5 rounded-full text-xs bg-red-500/10 text-red-400 border border-red-500/20">Critique</span>;
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">{t("title")}</h1>
          <p className="text-slate-400 text-sm mt-1">{t("subtitle")}</p>
        </div>
        <Link
          href="/scan"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium text-sm hover:opacity-90 transition-all hover:scale-105"
        >
          <Plus size={16} />
          {t("add_domain")}
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-colors">
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon size={20} className={stat.color} />
            </div>
            <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Domains table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="font-bold text-white">Domaines surveillés</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left px-6 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider">Domaine</th>
                <th className="text-left px-6 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider">Score</th>
                <th className="text-left px-6 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider">Statut</th>
                <th className="text-left px-6 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider">Dernier scan</th>
                <th className="text-left px-6 py-3 text-xs text-slate-400 font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_DOMAINS.map((d, i) => (
                <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                        <Globe size={14} className="text-slate-400" />
                      </div>
                      <span className="text-sm font-medium text-white">{d.domain}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10">
                        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="15" fill="none" stroke="#1e293b" strokeWidth="3" />
                          <circle
                            cx="18" cy="18" r="15" fill="none"
                            stroke={d.score >= 80 ? "#10b981" : d.score >= 60 ? "#f97316" : "#ef4444"}
                            strokeWidth="3"
                            strokeDasharray={`${(d.score / 100) * 94} 94`}
                          />
                        </svg>
                        <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${getScoreColor(d.score)}`}>
                          {d.score}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(d.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock size={12} />
                      {d.lastScan < 60
                        ? `${d.lastScan} ${t("minutes_ago")}`
                        : `${Math.round(d.lastScan / 60)} ${t("hours_ago")}`}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href="/scan"
                      className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                    >
                      Re-scanner →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
