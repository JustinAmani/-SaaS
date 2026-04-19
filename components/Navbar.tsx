"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Shield } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-gray-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg text-white">
              Cyber<span className="text-emerald-400">Guard</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-slate-400 hover:text-white transition-colors">
              {t("features")}
            </Link>
            <Link href="#pricing" className="text-sm text-slate-400 hover:text-white transition-colors">
              {t("pricing")}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="navbar" />
            <Link
              href="/login"
              className="text-sm text-slate-300 hover:text-white transition-colors px-3 py-2"
            >
              {t("login")}
            </Link>
            <Link
              href="/signup"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90 transition-opacity"
            >
              {t("signup")}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
