export type CheckStatus = "ok" | "warn" | "fail";

export type CheckResult = {
  key: string;
  status: CheckStatus;
  detail: string;
};

type Locale =
  | "fr"
  | "en"
  | "es"
  | "ar"
  | "zh"
  | "pt"
  | "ru"
  | "de"
  | "ja"
  | "hi";

type Templates = {
  intro: (domain: string, score: number) => string;
  allGood: string;
  closing: (count: number) => string;
};

const templates: Record<Locale, Templates> = {
  fr: {
    intro: (d, s) => `Le domaine ${d} obtient un score global de ${s}/100.`,
    allGood:
      "Aucune vulnérabilité majeure détectée. Continuez à surveiller régulièrement votre infrastructure.",
    closing: (n) =>
      n === 1
        ? "Corriger ce point permettra d'améliorer significativement votre score."
        : `Corriger ces ${n} points permettra d'améliorer significativement votre score.`,
  },
  en: {
    intro: (d, s) => `Domain ${d} reaches an overall score of ${s}/100.`,
    allGood:
      "No major vulnerabilities detected. Keep monitoring your infrastructure regularly.",
    closing: (n) =>
      n === 1
        ? "Fixing this issue will significantly improve your score."
        : `Fixing these ${n} issues will significantly improve your score.`,
  },
  es: {
    intro: (d, s) => `El dominio ${d} obtiene una puntuación global de ${s}/100.`,
    allGood:
      "No se detectaron vulnerabilidades importantes. Continúe supervisando su infraestructura.",
    closing: (n) =>
      n === 1
        ? "Corregir este punto mejorará significativamente su puntuación."
        : `Corregir estos ${n} puntos mejorará significativamente su puntuación.`,
  },
  pt: {
    intro: (d, s) => `O domínio ${d} obtém uma pontuação global de ${s}/100.`,
    allGood:
      "Nenhuma vulnerabilidade importante detectada. Continue monitorando sua infraestrutura.",
    closing: (n) =>
      n === 1
        ? "Corrigir este ponto melhorará significativamente sua pontuação."
        : `Corrigir estes ${n} pontos melhorará significativamente sua pontuação.`,
  },
  de: {
    intro: (d, s) => `Die Domain ${d} erreicht eine Gesamtpunktzahl von ${s}/100.`,
    allGood:
      "Keine größeren Schwachstellen erkannt. Überwachen Sie Ihre Infrastruktur weiterhin regelmäßig.",
    closing: (n) =>
      n === 1
        ? "Die Behebung dieses Punkts verbessert Ihre Punktzahl erheblich."
        : `Die Behebung dieser ${n} Punkte verbessert Ihre Punktzahl erheblich.`,
  },
  ru: {
    intro: (d, s) => `Домен ${d} получает общий балл ${s}/100.`,
    allGood:
      "Серьезных уязвимостей не обнаружено. Продолжайте регулярно отслеживать свою инфраструктуру.",
    closing: (n) =>
      n === 1
        ? "Устранение этой проблемы значительно улучшит ваш балл."
        : `Устранение этих ${n} проблем значительно улучшит ваш балл.`,
  },
  ar: {
    intro: (d, s) => `يحصل النطاق ${d} على درجة إجمالية قدرها ${s}/100.`,
    allGood:
      "لم يتم اكتشاف ثغرات أمنية كبيرة. استمر في مراقبة بنيتك التحتية بانتظام.",
    closing: (n) =>
      n === 1
        ? "سيؤدي إصلاح هذه النقطة إلى تحسين درجتك بشكل كبير."
        : `سيؤدي إصلاح هذه النقاط الـ ${n} إلى تحسين درجتك بشكل كبير.`,
  },
  zh: {
    intro: (d, s) => `域名 ${d} 的综合评分为 ${s}/100。`,
    allGood: "未检测到重大漏洞。请继续定期监控您的基础设施。",
    closing: (n) => `修复这 ${n} 个问题将显著提高您的评分。`,
  },
  ja: {
    intro: (d, s) => `ドメイン ${d} の総合スコアは ${s}/100 です。`,
    allGood: "重大な脆弱性は検出されませんでした。インフラの定期的な監視を継続してください。",
    closing: (n) => `これら ${n} 件の問題を修正することで、スコアが大幅に向上します。`,
  },
  hi: {
    intro: (d, s) => `डोमेन ${d} का समग्र स्कोर ${s}/100 है।`,
    allGood:
      "कोई बड़ी कमज़ोरी नहीं पाई गई। अपनी इन्फ्रास्ट्रक्चर की नियमित निगरानी जारी रखें।",
    closing: (n) =>
      n === 1
        ? "इस समस्या को ठीक करने से आपका स्कोर काफी बेहतर होगा।"
        : `इन ${n} समस्याओं को ठीक करने से आपका स्कोर काफी बेहतर होगा।`,
  },
};

type CheckRecommendations = Partial<Record<CheckStatus, string>>;

const recommendations: Record<Locale, Record<string, CheckRecommendations>> = {
  fr: {
    ssl: {
      warn: "Le certificat SSL/TLS doit être renouvelé ou mis à niveau vers TLS 1.3.",
      fail: "Aucun certificat SSL valide détecté — installez-en un immédiatement (Let's Encrypt est gratuit).",
    },
    hsts: {
      warn: "Activez l'en-tête HSTS avec max-age=31536000 et includeSubDomains.",
      fail: "L'en-tête HSTS est manquant — ajoutez-le pour forcer les connexions HTTPS.",
    },
    csp: {
      warn: "Renforcez votre Content Security Policy en supprimant les directives unsafe-inline et unsafe-eval.",
      fail: "Aucune Content Security Policy détectée — définissez-en une pour bloquer les attaques XSS.",
    },
    spf: {
      warn: "L'enregistrement SPF est trop permissif — passez de ?all à ~all ou -all.",
      fail: "Aucun enregistrement SPF — configurez-le pour empêcher l'usurpation d'email.",
    },
    xframe: {
      warn: "Définissez X-Frame-Options sur SAMEORIGIN ou DENY pour empêcher le clickjacking.",
      fail: "L'en-tête X-Frame-Options est manquant — votre site est vulnérable au clickjacking.",
    },
    ports: {
      warn: "Des ports non standard sont ouverts — fermez ceux qui ne sont pas indispensables.",
      fail: "Plusieurs ports sensibles sont exposés — auditez et fermez immédiatement.",
    },
    cookies: {
      warn: "Ajoutez les attributs Secure, HttpOnly et SameSite=Strict à vos cookies sensibles.",
      fail: "Vos cookies n'ont aucun attribut de sécurité — ils peuvent être interceptés.",
    },
  },
  en: {
    ssl: {
      warn: "Your SSL/TLS certificate should be renewed or upgraded to TLS 1.3.",
      fail: "No valid SSL certificate detected — install one immediately (Let's Encrypt is free).",
    },
    hsts: {
      warn: "Enable the HSTS header with max-age=31536000 and includeSubDomains.",
      fail: "HSTS header missing — add it to force HTTPS connections.",
    },
    csp: {
      warn: "Strengthen your Content Security Policy by removing unsafe-inline and unsafe-eval.",
      fail: "No Content Security Policy detected — define one to block XSS attacks.",
    },
    spf: {
      warn: "Your SPF record is too permissive — switch from ?all to ~all or -all.",
      fail: "No SPF record — configure one to prevent email spoofing.",
    },
    xframe: {
      warn: "Set X-Frame-Options to SAMEORIGIN or DENY to prevent clickjacking.",
      fail: "X-Frame-Options header missing — your site is vulnerable to clickjacking.",
    },
    ports: {
      warn: "Non-standard ports are open — close any that aren't required.",
      fail: "Several sensitive ports are exposed — audit and close immediately.",
    },
    cookies: {
      warn: "Add Secure, HttpOnly and SameSite=Strict attributes to sensitive cookies.",
      fail: "Your cookies have no security attributes — they can be intercepted.",
    },
  },
  es: {
    ssl: {
      warn: "El certificado SSL/TLS debe renovarse o actualizarse a TLS 1.3.",
      fail: "No se detectó un certificado SSL válido — instale uno inmediatamente (Let's Encrypt es gratis).",
    },
    hsts: {
      warn: "Active el encabezado HSTS con max-age=31536000 e includeSubDomains.",
      fail: "Falta el encabezado HSTS — añádalo para forzar conexiones HTTPS.",
    },
    csp: {
      warn: "Refuerce su Content Security Policy eliminando unsafe-inline y unsafe-eval.",
      fail: "No se detectó ninguna Content Security Policy — defina una para bloquear ataques XSS.",
    },
    spf: {
      warn: "El registro SPF es demasiado permisivo — cambie de ?all a ~all o -all.",
      fail: "Sin registro SPF — configúrelo para evitar la suplantación de correo.",
    },
    xframe: {
      warn: "Defina X-Frame-Options como SAMEORIGIN o DENY para evitar el clickjacking.",
      fail: "Falta el encabezado X-Frame-Options — su sitio es vulnerable al clickjacking.",
    },
    ports: {
      warn: "Hay puertos no estándar abiertos — cierre los que no sean necesarios.",
      fail: "Varios puertos sensibles están expuestos — audite y cierre inmediatamente.",
    },
    cookies: {
      warn: "Añada los atributos Secure, HttpOnly y SameSite=Strict a las cookies sensibles.",
      fail: "Sus cookies no tienen atributos de seguridad — pueden ser interceptadas.",
    },
  },
  pt: {
    ssl: {
      warn: "O certificado SSL/TLS deve ser renovado ou atualizado para TLS 1.3.",
      fail: "Nenhum certificado SSL válido detectado — instale um imediatamente (Let's Encrypt é gratuito).",
    },
    hsts: {
      warn: "Ative o cabeçalho HSTS com max-age=31536000 e includeSubDomains.",
      fail: "Cabeçalho HSTS ausente — adicione-o para forçar conexões HTTPS.",
    },
    csp: {
      warn: "Reforce sua Content Security Policy removendo unsafe-inline e unsafe-eval.",
      fail: "Nenhuma Content Security Policy detectada — defina uma para bloquear ataques XSS.",
    },
    spf: {
      warn: "O registro SPF é muito permissivo — mude de ?all para ~all ou -all.",
      fail: "Sem registro SPF — configure um para evitar spoofing de email.",
    },
    xframe: {
      warn: "Defina X-Frame-Options como SAMEORIGIN ou DENY para evitar clickjacking.",
      fail: "Cabeçalho X-Frame-Options ausente — seu site está vulnerável a clickjacking.",
    },
    ports: {
      warn: "Há portas não padrão abertas — feche as que não forem necessárias.",
      fail: "Várias portas sensíveis estão expostas — audite e feche imediatamente.",
    },
    cookies: {
      warn: "Adicione os atributos Secure, HttpOnly e SameSite=Strict aos cookies sensíveis.",
      fail: "Seus cookies não têm atributos de segurança — podem ser interceptados.",
    },
  },
  de: {
    ssl: {
      warn: "Das SSL/TLS-Zertifikat sollte erneuert oder auf TLS 1.3 aktualisiert werden.",
      fail: "Kein gültiges SSL-Zertifikat erkannt — installieren Sie sofort eines (Let's Encrypt ist kostenlos).",
    },
    hsts: {
      warn: "Aktivieren Sie den HSTS-Header mit max-age=31536000 und includeSubDomains.",
      fail: "HSTS-Header fehlt — fügen Sie ihn hinzu, um HTTPS-Verbindungen zu erzwingen.",
    },
    csp: {
      warn: "Verstärken Sie Ihre Content Security Policy durch Entfernen von unsafe-inline und unsafe-eval.",
      fail: "Keine Content Security Policy erkannt — definieren Sie eine, um XSS-Angriffe zu blockieren.",
    },
    spf: {
      warn: "Ihr SPF-Eintrag ist zu permissiv — wechseln Sie von ?all zu ~all oder -all.",
      fail: "Kein SPF-Eintrag — konfigurieren Sie einen, um E-Mail-Spoofing zu verhindern.",
    },
    xframe: {
      warn: "Setzen Sie X-Frame-Options auf SAMEORIGIN oder DENY, um Clickjacking zu verhindern.",
      fail: "X-Frame-Options-Header fehlt — Ihre Website ist anfällig für Clickjacking.",
    },
    ports: {
      warn: "Nicht-Standard-Ports sind offen — schließen Sie nicht benötigte.",
      fail: "Mehrere sensible Ports sind exponiert — sofort prüfen und schließen.",
    },
    cookies: {
      warn: "Fügen Sie sensiblen Cookies die Attribute Secure, HttpOnly und SameSite=Strict hinzu.",
      fail: "Ihre Cookies haben keine Sicherheitsattribute — sie können abgefangen werden.",
    },
  },
  ru: {
    ssl: {
      warn: "Сертификат SSL/TLS следует обновить или перейти на TLS 1.3.",
      fail: "Действительный сертификат SSL не обнаружен — установите его немедленно (Let's Encrypt бесплатен).",
    },
    hsts: {
      warn: "Включите заголовок HSTS с max-age=31536000 и includeSubDomains.",
      fail: "Заголовок HSTS отсутствует — добавьте его для принудительного HTTPS.",
    },
    csp: {
      warn: "Усильте Content Security Policy, удалив unsafe-inline и unsafe-eval.",
      fail: "Content Security Policy не обнаружена — определите её для блокировки XSS-атак.",
    },
    spf: {
      warn: "Запись SPF слишком разрешительна — измените ?all на ~all или -all.",
      fail: "Запись SPF отсутствует — настройте её, чтобы предотвратить спуфинг электронной почты.",
    },
    xframe: {
      warn: "Установите X-Frame-Options в SAMEORIGIN или DENY для предотвращения кликджекинга.",
      fail: "Заголовок X-Frame-Options отсутствует — ваш сайт уязвим к кликджекингу.",
    },
    ports: {
      warn: "Открыты нестандартные порты — закройте те, которые не требуются.",
      fail: "Несколько чувствительных портов открыты — немедленно проведите аудит и закройте.",
    },
    cookies: {
      warn: "Добавьте атрибуты Secure, HttpOnly и SameSite=Strict к чувствительным cookies.",
      fail: "У ваших cookies нет атрибутов безопасности — они могут быть перехвачены.",
    },
  },
  ar: {
    ssl: {
      warn: "يجب تجديد شهادة SSL/TLS أو الترقية إلى TLS 1.3.",
      fail: "لم يتم اكتشاف شهادة SSL صالحة — قم بتثبيت واحدة على الفور (Let's Encrypt مجاني).",
    },
    hsts: {
      warn: "قم بتمكين رأس HSTS مع max-age=31536000 و includeSubDomains.",
      fail: "رأس HSTS مفقود — أضفه لفرض اتصالات HTTPS.",
    },
    csp: {
      warn: "عزز Content Security Policy بإزالة unsafe-inline و unsafe-eval.",
      fail: "لم يتم اكتشاف Content Security Policy — حدد واحدة لمنع هجمات XSS.",
    },
    spf: {
      warn: "سجل SPF متساهل جدًا — انتقل من ?all إلى ~all أو -all.",
      fail: "لا يوجد سجل SPF — قم بتكوينه لمنع انتحال البريد الإلكتروني.",
    },
    xframe: {
      warn: "اضبط X-Frame-Options على SAMEORIGIN أو DENY لمنع clickjacking.",
      fail: "رأس X-Frame-Options مفقود — موقعك عرضة للـ clickjacking.",
    },
    ports: {
      warn: "هناك منافذ غير قياسية مفتوحة — أغلق تلك التي ليست ضرورية.",
      fail: "العديد من المنافذ الحساسة مكشوفة — قم بالتدقيق والإغلاق على الفور.",
    },
    cookies: {
      warn: "أضف سمات Secure و HttpOnly و SameSite=Strict إلى ملفات تعريف الارتباط الحساسة.",
      fail: "ملفات تعريف الارتباط الخاصة بك ليس لديها سمات أمان — يمكن اعتراضها.",
    },
  },
  zh: {
    ssl: {
      warn: "应续订 SSL/TLS 证书或升级到 TLS 1.3。",
      fail: "未检测到有效的 SSL 证书 — 请立即安装(Let's Encrypt 免费)。",
    },
    hsts: {
      warn: "启用 HSTS 标头,设置 max-age=31536000 和 includeSubDomains。",
      fail: "缺少 HSTS 标头 — 添加它以强制 HTTPS 连接。",
    },
    csp: {
      warn: "通过移除 unsafe-inline 和 unsafe-eval 来加强您的 Content Security Policy。",
      fail: "未检测到 Content Security Policy — 定义一个以阻止 XSS 攻击。",
    },
    spf: {
      warn: "SPF 记录过于宽松 — 将 ?all 改为 ~all 或 -all。",
      fail: "无 SPF 记录 — 配置一个以防止电子邮件欺骗。",
    },
    xframe: {
      warn: "将 X-Frame-Options 设置为 SAMEORIGIN 或 DENY 以防止点击劫持。",
      fail: "缺少 X-Frame-Options 标头 — 您的网站易受点击劫持攻击。",
    },
    ports: {
      warn: "有非标准端口开放 — 关闭不必要的端口。",
      fail: "多个敏感端口已暴露 — 请立即审核并关闭。",
    },
    cookies: {
      warn: "为敏感 cookie 添加 Secure、HttpOnly 和 SameSite=Strict 属性。",
      fail: "您的 cookie 没有安全属性 — 它们可能被截获。",
    },
  },
  ja: {
    ssl: {
      warn: "SSL/TLS 証明書を更新するか、TLS 1.3 にアップグレードしてください。",
      fail: "有効な SSL 証明書が検出されません — 直ちにインストールしてください(Let's Encrypt は無料)。",
    },
    hsts: {
      warn: "max-age=31536000 と includeSubDomains で HSTS ヘッダーを有効にしてください。",
      fail: "HSTS ヘッダーがありません — HTTPS 接続を強制するために追加してください。",
    },
    csp: {
      warn: "unsafe-inline と unsafe-eval を削除して Content Security Policy を強化してください。",
      fail: "Content Security Policy が検出されません — XSS 攻撃をブロックするために定義してください。",
    },
    spf: {
      warn: "SPF レコードが寛容すぎます — ?all を ~all または -all に変更してください。",
      fail: "SPF レコードがありません — メールスプーフィングを防ぐために設定してください。",
    },
    xframe: {
      warn: "クリックジャッキングを防ぐために X-Frame-Options を SAMEORIGIN または DENY に設定してください。",
      fail: "X-Frame-Options ヘッダーがありません — サイトはクリックジャッキングに対して脆弱です。",
    },
    ports: {
      warn: "非標準ポートが開いています — 不要なものを閉じてください。",
      fail: "複数の機密ポートが公開されています — 直ちに監査して閉じてください。",
    },
    cookies: {
      warn: "機密 Cookie に Secure、HttpOnly、SameSite=Strict 属性を追加してください。",
      fail: "Cookie にセキュリティ属性がありません — 傍受される可能性があります。",
    },
  },
  hi: {
    ssl: {
      warn: "SSL/TLS प्रमाणपत्र को नवीनीकृत करें या TLS 1.3 में अपग्रेड करें।",
      fail: "कोई वैध SSL प्रमाणपत्र नहीं मिला — तुरंत एक स्थापित करें (Let's Encrypt मुफ्त है)।",
    },
    hsts: {
      warn: "max-age=31536000 और includeSubDomains के साथ HSTS हेडर सक्षम करें।",
      fail: "HSTS हेडर गायब है — HTTPS कनेक्शन लागू करने के लिए इसे जोड़ें।",
    },
    csp: {
      warn: "unsafe-inline और unsafe-eval हटाकर अपनी Content Security Policy को मजबूत करें।",
      fail: "कोई Content Security Policy नहीं मिली — XSS हमलों को रोकने के लिए एक परिभाषित करें।",
    },
    spf: {
      warn: "आपका SPF रिकॉर्ड बहुत अनुमेय है — ?all से ~all या -all पर स्विच करें।",
      fail: "कोई SPF रिकॉर्ड नहीं — ईमेल स्पूफिंग को रोकने के लिए इसे कॉन्फ़िगर करें।",
    },
    xframe: {
      warn: "क्लिकजैकिंग को रोकने के लिए X-Frame-Options को SAMEORIGIN या DENY पर सेट करें।",
      fail: "X-Frame-Options हेडर गायब है — आपकी साइट क्लिकजैकिंग के लिए असुरक्षित है।",
    },
    ports: {
      warn: "गैर-मानक पोर्ट खुले हैं — जो आवश्यक नहीं हैं उन्हें बंद करें।",
      fail: "कई संवेदनशील पोर्ट उजागर हैं — तुरंत ऑडिट करें और बंद करें।",
    },
    cookies: {
      warn: "संवेदनशील कुकीज़ में Secure, HttpOnly और SameSite=Strict विशेषताएँ जोड़ें।",
      fail: "आपकी कुकीज़ में कोई सुरक्षा विशेषता नहीं है — उन्हें इंटरसेप्ट किया जा सकता है।",
    },
  },
};

function resolveLocale(locale: string): Locale {
  return (locale in templates ? locale : "fr") as Locale;
}

export function generateAnalysis(
  domain: string,
  results: CheckResult[],
  locale: string,
): string {
  const lang = resolveLocale(locale);
  const okCount = results.filter((r) => r.status === "ok").length;
  const score = results.length === 0 ? 0 : Math.round((okCount / results.length) * 100);

  const issues = results.filter((r) => r.status !== "ok");
  const tpl = templates[lang];

  if (issues.length === 0) {
    return `${tpl.intro(domain, score)} ${tpl.allGood}`;
  }

  const advices = issues
    .map((r) => recommendations[lang]?.[r.key]?.[r.status])
    .filter((s): s is string => Boolean(s));

  return `${tpl.intro(domain, score)} ${advices.join(" ")} ${tpl.closing(issues.length)}`;
}
