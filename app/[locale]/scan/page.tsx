"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ScanLine, CheckCircle, AlertTriangle, XCircle, Loader2, Sparkles } from "lucide-react";

const SCAN_STEPS = ["step_dns", "step_ssl", "step_headers", "step_dns_sec", "step_ports", "step_cookies", "step_ai"] as const;

const MOCK_RESULTS = [
  { key: "ssl", status: "ok", detail: "Valid • expires in 284 days • TLS 1.3" },
  { key: "hsts", status: "ok", detail: "max-age=31536000; includeSubDomains" },
  { key: "csp", status: "warn", detail: "Policy too permissive — unsafe-inline detected" },
  { key: "spf", status: "ok", detail: "v=spf1 include:_spf.google.com ~all" },
  { key: "xframe", status: "ok", detail: "SAMEORIGIN" },
  { key: "ports", status: "warn", detail: "Port 8080 open — consider closing" },
  { key: "cookies", status: "ok", detail: "Secure; HttpOnly; SameSite=Strict" },
];

export default function ScanPage() {
  const t = useTranslations();
  const [domain, setDomain] = useState("");
  const [scanning, setScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [done, setDone] = useState(false);
  const [aiText, setAiText] = useState("");

  const handleScan = async () => {
    if (!domain.trim()) return;
    setScanning(true);
    setDone(false);
    setCurrentStep(0);
    setAiText("");

    for (let i = 0; i < SCAN_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise((r) => setTimeout(r, 600));
    }

    setDone(true);
    setScanning(false);
    setAiText(
      "Le domaine présente un niveau de sécurité satisfaisant (score 87/100). Les points forts incluent un certificat SSL valide et une configuration HSTS exemplaire. Deux points d'attention : la Content Security Policy devrait être renforcée en supprimant la directive unsafe-inline, et le port 8080 non nécessaire devrait être fermé. Ces corrections simples permettraient d'atteindre un score supérieur à 95/100."
    );
  };

  const okCount = MOCK_RESULTS.filter((r) => r.status === "ok").length;
  const warnCount = MOCK_RESULTS.filter((r) => r.status === "warn").length;
  const score = Math.round((okCount / MOCK_RESULTS.length) * 100);

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">{t("scan.title")}</h1>
        <p className="text-slate-400 text-sm mt-1">{t("scan.subtitle")}</p>
      </div>

      {/* Input */}
      <div className="flex gap-3 mb-8">
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder={t("scan.placeholder")}
          onKeyDown={(e) => e.key === "Enter" && handleScan()}
          className="flex-1 px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-colors"
        />
        <button
          onClick={handleScan}
          disabled={scanning || !domain.trim()}
          className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {scanning ? <Loader2 size={18} className="animate-spin" /> : <ScanLine size={18} />}
          {scanning ? t("scan.scanning") : t("scan.button")}
        </button>
      </div>

      {/* Progress steps */}
      {(scanning || done) && (
        <div className="mb-8 p-6 rounded-2xl border border-slate-800 bg-slate-900/50">
          <div className="space-y-3">
            {SCAN_STEPS.map((step, i) => {
              const isActive = i === currentStep && scanning;
              const isDone = i < currentStep || done;
              return (
                <div key={step} className={`flex items-center gap-3 text-sm transition-all ${
                  isDone ? "text-emerald-400" : isActive ? "text-white" : "text-slate-600"
                }`}>
                  {isDone ? (
                    <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                  ) : isActive ? (
                    <Loader2 size={16} className="animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
                  )}
                  {t(`scan.${step}`)}
                </div>
              );
            })}
          </div>
          {done && (
            <div className="mt-4 pt-4 border-t border-slate-800 text-sm text-emerald-400 font-medium">
              ✓ {t("scan.complete")}
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {done && (
        <>
          {/* Score */}
          <div className="flex items-center gap-6 p-6 rounded-2xl border border-slate-800 bg-slate-900/50 mb-6">
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="#1e293b" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15" fill="none"
                  stroke={score >= 80 ? "#10b981" : "#f97316"}
                  strokeWidth="3"
                  strokeDasharray={`${(score / 100) * 94} 94`}
                  className="transition-all duration-1000"
                />
              </svg>
              <span className={`absolute inset-0 flex items-center justify-center text-lg font-black ${score >= 80 ? "text-emerald-400" : "text-orange-400"}`}>
                {score}
              </span>
            </div>
            <div className="flex-1">
              <div className="text-white font-bold mb-2">{domain}</div>
              <div className="flex gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle size={14} /> {okCount} {t("checks.status_ok")}
                </span>
                <span className="flex items-center gap-1.5 text-orange-400">
                  <AlertTriangle size={14} /> {warnCount} {t("checks.status_warn")}
                </span>
              </div>
            </div>
          </div>

          {/* Checks list */}
          <div className="space-y-2 mb-6">
            {MOCK_RESULTS.map((result) => (
              <div key={result.key} className="flex items-center gap-4 p-4 rounded-xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60 transition-colors">
                {result.status === "ok" ? (
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                ) : result.status === "warn" ? (
                  <AlertTriangle size={18} className="text-orange-400 shrink-0" />
                ) : (
                  <XCircle size={18} className="text-red-400 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white">{t(`checks.${result.key}`)}</div>
                  <div className="text-xs text-slate-400 truncate">{result.detail}</div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full border shrink-0 ${
                  result.status === "ok"
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                }`}>
                  {result.status === "ok" ? t("checks.status_ok") : t("checks.status_warn")}
                </span>
              </div>
            ))}
          </div>

          {/* AI Analysis */}
          <div className="p-6 rounded-2xl border border-violet-500/20 bg-violet-500/5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                <Sparkles size={12} className="text-white" />
              </div>
              <span className="text-xs font-bold text-violet-400 uppercase tracking-wider">{t("ai.badge")}</span>
              <span className="text-sm font-semibold text-white">{t("ai.title")}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{aiText}</p>
          </div>
        </>
      )}
    </div>
  );
}
