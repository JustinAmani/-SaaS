import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield, CheckCircle } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function SignupPage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.05)_0%,_transparent_70%)] pointer-events-none" />

      <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4">
        <LanguageSwitcher variant="navbar" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-emerald-500/25">
              <Shield size={20} className="text-white" />
            </div>
            <span className="font-bold text-2xl text-white">Cyber<span className="text-emerald-400">Guard</span></span>
          </Link>
          <h1 className="text-2xl font-bold text-white mt-4">{t("auth.signup")}</h1>
          <p className="text-slate-400 text-sm mt-1">{t("landing.free_trial")}</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur border border-slate-700 rounded-2xl p-8 shadow-2xl">
          {/* Benefits */}
          <div className="flex flex-wrap gap-3 mb-6">
            {[t("landing.no_install"), t("landing.results_60s"), t("landing.no_commitment")].map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                <CheckCircle size={11} />
                {b}
              </span>
            ))}
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-2">{t("auth.name")}</label>
              <input
                type="text"
                placeholder="Jean Dupont"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">{t("auth.email")}</label>
              <input
                type="email"
                placeholder="vous@exemple.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-colors text-sm"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">{t("auth.password")}</label>
              <input
                type="password"
                placeholder="Minimum 8 caractères"
                className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-colors text-sm"
              />
            </div>
            <Link
              href="/dashboard"
              className="block w-full text-center py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all hover:scale-[1.02] shadow-lg shadow-emerald-500/20 text-sm mt-2"
            >
              {t("auth.cta")}
            </Link>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Déjà un compte ?{" "}
            <Link href="/login" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              {t("auth.login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
