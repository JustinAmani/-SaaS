import { useTranslations } from "next-intl";
import Navbar from "@/components/Navbar";
import { Link } from "@/i18n/navigation";
import {
  Shield, Zap, Lock, Globe, BarChart3, AlertTriangle,
  CheckCircle, ArrowRight, Star, ChevronRight
} from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function HomePage() {
  const t = useTranslations();

  const stats = [
    { value: "12,400+", label: t("hero.stat_sites") },
    { value: "99.9%", label: t("hero.stat_uptime") },
    { value: "< 3min", label: t("hero.stat_detection") },
    { value: "98%", label: t("hero.stat_satisfaction") },
  ];

  const features = [
    {
      icon: Shield,
      title: "SSL/TLS Monitoring",
      desc: "Détection automatique des certificats expirés ou mal configurés",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Lock,
      title: "HTTP Security Headers",
      desc: "Vérification HSTS, CSP, X-Frame-Options, et 20+ autres headers",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: AlertTriangle,
      title: "Port Scanner",
      desc: "Détection des ports ouverts et services exposés non nécessaires",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Zap,
      title: "AI Analysis",
      desc: "Recommandations personnalisées générées par intelligence artificielle",
      color: "from-violet-500 to-purple-500",
    },
    {
      icon: Globe,
      title: "DNS Security",
      desc: "Vérification SPF, DKIM, DMARC pour sécuriser vos emails",
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: BarChart3,
      title: "PDF Reports",
      desc: "Rapports professionnels exportables pour vos clients et audits",
      color: "from-amber-500 to-yellow-500",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "0",
      features: ["3 domaines", "Scan mensuel", "Score de sécurité", "Alertes email"],
      cta: t("pricing.cta_start"),
      highlight: false,
    },
    {
      name: "Pro",
      price: "29",
      features: ["20 domaines", "Scan quotidien", "Analyse IA", "Rapports PDF", "Alertes temps réel", "API access"],
      cta: t("pricing.cta_pro"),
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "99",
      features: ["Domaines illimités", "Scan en continu", "Analyse IA avancée", "White-label PDF", "Support dédié", "SLA 99.9%"],
      cta: t("pricing.cta_enterprise"),
      highlight: false,
    },
  ];

  const testimonials = [
    {
      name: "Marc Dubois",
      role: "CTO, TechFlow",
      text: "CyberGuard a détecté une faille critique sur notre domaine en moins de 5 minutes. Incroyable.",
      rating: 5,
      avatar: "MD",
    },
    {
      name: "Sophie Laurent",
      role: "RSSI, FinancePlus",
      text: "Les rapports PDF sont parfaits pour nos audits trimestriels. Un gain de temps énorme.",
      rating: 5,
      avatar: "SL",
    },
    {
      name: "Ahmed Hassan",
      role: "DevOps Lead, CloudBase",
      text: "L'intégration était simple et les alertes en temps réel sont vraiment fiables.",
      rating: 5,
      avatar: "AH",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.05)_0%,_transparent_70%)]" />
          {/* Grid */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNNjAgMEwwIDYwTTYwIDYwTDAgMCIgc3Ryb2tlPSIjMTAyNTM4IiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvZz48L3N2Zz4=')] opacity-30" />
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {t("hero.badge")}
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6">
            <span className="text-white">{t("hero.title_1")}</span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {t("hero.title_2")}
            </span>
            <br />
            <span className="text-white">{t("hero.title_3")}</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/signup"
              className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-emerald-500/25"
            >
              {t("hero.cta_primary")}
              <ArrowRight size={20} />
            </Link>
            <Link
              href="#how"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-slate-700 text-slate-300 font-medium hover:border-slate-500 hover:text-white transition-all"
            >
              {t("hero.cta_secondary")}
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo scan preview */}
      <section className="py-20 px-4 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-3 text-xs text-slate-400 font-mono">CyberGuard Scanner v2.1</span>
            </div>
            <div className="bg-slate-950 p-6 font-mono text-sm space-y-3">
              <div className="text-slate-400">$ cyberguard scan example.com</div>
              <div className="flex items-center gap-3">
                <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                <span className="text-emerald-400">SSL/TLS ✓</span>
                <span className="text-slate-500">— Valid, expires in 284 days</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                <span className="text-emerald-400">HSTS ✓</span>
                <span className="text-slate-500">— max-age=31536000; includeSubDomains</span>
              </div>
              <div className="flex items-center gap-3">
                <AlertTriangle size={14} className="text-orange-400 shrink-0" />
                <span className="text-orange-400">CSP ⚠</span>
                <span className="text-slate-500">— Policy too permissive</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                <span className="text-emerald-400">SPF ✓</span>
                <span className="text-slate-500">— v=spf1 include:_spf.google.com ~all</span>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                ✓ Score: 87/100 — 5 checks passed, 2 warnings
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">
              {t("nav.features")}
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Tout ce dont vous avez besoin pour surveiller et sécuriser votre infrastructure web.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-600 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-4 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">{t("landing.how_title")}</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500 to-cyan-500 rtl:left-auto rtl:right-8" />
            <div className="space-y-8">
              {[
                { step: "01", title: "Entrez votre domaine", desc: "Saisissez simplement votre nom de domaine ou URL dans le champ de scan." },
                { step: "02", title: "Analyse automatique", desc: "CyberGuard lance 15+ vérifications de sécurité en parallèle en moins de 60 secondes." },
                { step: "03", title: "Rapport & Recommandations IA", desc: "Recevez un score, un rapport détaillé et des recommandations générées par IA." },
              ].map((item) => (
                <div key={item.step} className="flex gap-8 items-start rtl:flex-row-reverse">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 z-10">
                    <span className="text-lg font-black text-emerald-400">{item.step}</span>
                  </div>
                  <div className="pt-3">
                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">{t("landing.testimonials_title")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t2, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-600 transition-all">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t2.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">&ldquo;{t2.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white">
                    {t2.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t2.name}</div>
                    <div className="text-xs text-slate-500">{t2.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-slate-900/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">{t("pricing.title")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-2xl border transition-all ${
                  plan.highlight
                    ? "border-emerald-500/40 bg-gradient-to-b from-emerald-500/10 to-transparent shadow-xl shadow-emerald-500/10 scale-105"
                    : "border-slate-800 bg-slate-900/50 hover:border-slate-600"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-bold">
                    {t("pricing.most_popular")}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">${plan.price}</span>
                    <span className="text-slate-400 text-sm">{t("pricing.per_month")}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle size={15} className="text-emerald-400 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/signup"
                  className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlight
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90"
                      : "border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-12 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.1)_0%,_transparent_70%)] pointer-events-none" />
            <div className="relative">
              <h2 className="text-4xl font-black text-white mb-4">{t("landing.cta_title")}</h2>
              <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm text-slate-400">
                {[t("landing.no_install"), t("landing.results_60s"), t("landing.free_trial"), t("landing.no_commitment")].map((item, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-400" />
                    {item}
                  </span>
                ))}
              </div>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105"
              >
                {t("hero.cta_primary")}
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                <Shield size={14} className="text-white" />
              </div>
              <span className="font-bold text-white">Cyber<span className="text-emerald-400">Guard</span></span>
            </div>
            <p className="text-xs text-slate-500">© 2025 CyberGuard. All rights reserved.</p>
            <LanguageSwitcher variant="footer" />
          </div>
        </div>
      </footer>
    </div>
  );
}
