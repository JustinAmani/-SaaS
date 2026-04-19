"use client";

import { useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

const LANGUAGES = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "zh", label: "中文简体", flag: "🇨🇳" },
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
];

export default function SettingsPage() {
  const t = useTranslations("settings");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [saved, setSaved] = useState(false);
  const [selectedLang, setSelectedLang] = useState(locale);

  const handleSave = () => {
    router.replace(pathname, { locale: selectedLang });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-white">Paramètres</h1>
        <p className="text-slate-400 text-sm mt-1">Gérez vos préférences</p>
      </div>

      {/* Language section */}
      <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50">
        <h2 className="font-bold text-white mb-1">{t("language")}</h2>
        <p className="text-sm text-slate-400 mb-6">{t("language_sub")}</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                selectedLang === lang.code
                  ? "border-emerald-500 bg-emerald-500/10 shadow-md shadow-emerald-500/10"
                  : "border-slate-700 bg-slate-900 hover:border-slate-500 hover:bg-slate-800"
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <span className={`text-xs font-medium ${selectedLang === lang.code ? "text-emerald-400" : "text-slate-400"}`}>
                {lang.label}
              </span>
              {selectedLang === lang.code && (
                <CheckCircle size={12} className="text-emerald-400" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={handleSave}
          className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
            saved
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90 hover:scale-[1.02]"
          }`}
        >
          {saved ? t("saved") : t("save")}
        </button>
      </div>
    </div>
  );
}
