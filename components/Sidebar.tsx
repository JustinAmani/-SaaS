"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import {
  Shield, LayoutDashboard, ScanLine, Bell, FileText,
  CreditCard, Settings, LogOut, Activity
} from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLocale } from "next-intl";

export default function Sidebar() {
  const t = useTranslations("sidebar");
  const pathname = usePathname();
  const locale = useLocale();

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: t("dashboard") },
    { href: "/scan", icon: ScanLine, label: t("new_scan") },
    { href: "/alerts", icon: Bell, label: t("alerts") },
    { href: "/reports", icon: FileText, label: t("reports") },
    { href: "/billing", icon: CreditCard, label: t("billing") },
    { href: "/settings", icon: Settings, label: t("settings") },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-950 border-r border-slate-800 flex flex-col z-40 rtl:left-auto rtl:right-0 rtl:border-r-0 rtl:border-l">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Shield size={18} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg">
            Cyber<span className="text-emerald-400">Guard</span>
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <item.icon size={18} className={isActive ? "text-emerald-400" : ""} />
              <span>{item.label}</span>
              {item.href === "/alerts" && (
                <span className="ml-auto bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">3</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 space-y-2">
        {/* Status */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
          <Activity size={14} className="text-emerald-400" />
          <span className="text-xs text-emerald-400">{t("status")}</span>
          <span className="ml-auto w-2 h-2 rounded-full bg-emerald-400 pulse-glow" />
        </div>

        {/* Language switcher */}
        <LanguageSwitcher variant="sidebar" />

        {/* Logout */}
        <button className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-colors">
          <LogOut size={16} />
          <span>{t("logout")}</span>
        </button>
      </div>
    </aside>
  );
}
