import { useTranslations } from "next-intl";
import { AlertTriangle, ShieldAlert, X, Bell } from "lucide-react";

const MOCK_ALERTS = [
  { id: 1, domain: "shop.monsite.fr", message: "Certificat SSL expire dans 7 jours", severity: "critical", time: "il y a 5 min" },
  { id: 2, domain: "api.monsite.fr", message: "Port 8080 non sécurisé détecté", severity: "warning", time: "il y a 1h" },
  { id: 3, domain: "shop.monsite.fr", message: "Header CSP absent — risque XSS", severity: "critical", time: "il y a 2h" },
];

export default function AlertsPage() {
  const t = useTranslations("alerts");

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-white">{t("title")}</h1>
          <p className="text-slate-400 text-sm mt-1">{MOCK_ALERTS.length} alertes actives</p>
        </div>
        <button className="text-sm text-slate-400 hover:text-red-400 transition-colors border border-slate-700 hover:border-red-500/50 px-4 py-2 rounded-xl">
          {t("clear_all")}
        </button>
      </div>

      {MOCK_ALERTS.length === 0 ? (
        <div className="text-center py-24">
          <Bell size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">{t("no_alerts")}</p>
          <p className="text-slate-600 text-sm mt-1">{t("no_alerts_sub")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {MOCK_ALERTS.map((alert) => (
            <div
              key={alert.id}
              className={`flex items-start gap-4 p-5 rounded-2xl border transition-all hover:scale-[1.01] ${
                alert.severity === "critical"
                  ? "bg-red-500/5 border-red-500/20 hover:border-red-500/40"
                  : "bg-orange-500/5 border-orange-500/20 hover:border-orange-500/40"
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                alert.severity === "critical" ? "bg-red-500/20" : "bg-orange-500/20"
              }`}>
                {alert.severity === "critical"
                  ? <ShieldAlert size={18} className="text-red-400" />
                  : <AlertTriangle size={18} className="text-orange-400" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold uppercase tracking-wider ${
                    alert.severity === "critical" ? "text-red-400" : "text-orange-400"
                  }`}>
                    {alert.severity === "critical" ? t("severity_critical") : t("severity_warning")}
                  </span>
                  <span className="text-slate-500 text-xs">•</span>
                  <span className="text-slate-500 text-xs">{alert.domain}</span>
                </div>
                <p className="text-sm text-white font-medium">{alert.message}</p>
                <p className="text-xs text-slate-500 mt-1">{alert.time}</p>
              </div>
              <button className="text-slate-600 hover:text-slate-400 transition-colors shrink-0">
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
