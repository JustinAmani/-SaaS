import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CheckCircle, CreditCard } from "lucide-react";

export default function BillingPage() {
  const t = useTranslations("pricing");

  const plans = [
    {
      name: "Starter",
      price: "0",
      features: ["3 domaines", "Scan mensuel", "Score de sécurité"],
      current: false,
    },
    {
      name: "Pro",
      price: "29",
      features: ["20 domaines", "Scan quotidien", "Analyse IA", "Rapports PDF"],
      current: true,
    },
    {
      name: "Enterprise",
      price: "99",
      features: ["Domaines illimités", "Scan continu", "Support dédié", "SLA 99.9%"],
      current: false,
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">{t("title")}</h1>
        <p className="text-slate-400 text-sm mt-1">Gérez votre abonnement</p>
      </div>

      {/* Current plan */}
      <div className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 mb-8">
        <div className="flex items-center gap-3 mb-2">
          <CreditCard size={20} className="text-emerald-400" />
          <span className="font-bold text-white">Plan actuel : Pro</span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            Actif
          </span>
        </div>
        <p className="text-sm text-slate-400">Prochain renouvellement le 1er février 2025 — $29/mois</p>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`p-6 rounded-2xl border transition-all ${
              plan.current
                ? "border-emerald-500/30 bg-emerald-500/5"
                : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
            }`}
          >
            {plan.current && (
              <div className="text-xs text-emerald-400 font-bold mb-3 uppercase tracking-wider">Plan actuel</div>
            )}
            <h3 className="font-bold text-white mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-black text-white">${plan.price}</span>
              <span className="text-slate-400 text-sm">{t("per_month")}</span>
            </div>
            <ul className="space-y-2 mb-6">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle size={13} className="text-emerald-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              disabled={plan.current}
              className={`w-full py-2.5 px-4 rounded-xl text-sm font-medium transition-all ${
                plan.current
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 cursor-default"
                  : "border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {plan.current ? "Plan actuel" : `Passer à ${plan.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
