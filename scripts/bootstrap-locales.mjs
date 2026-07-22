import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const locales = [
  "ar",
  "he",
  "fr",
  "es",
  "de",
  "it",
  "pt-BR",
  "tr",
  "ja",
  "ko",
  "zh-CN",
];

function deepMergeStructure(base, overlay) {
  const out = {};
  for (const key of Object.keys(base)) {
    const baseVal = base[key];
    const overlayVal = overlay?.[key];
    if (
      baseVal !== null &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal)
    ) {
      out[key] = deepMergeStructure(
        baseVal,
        typeof overlayVal === "object" && overlayVal !== null ? overlayVal : {},
      );
    } else {
      out[key] = overlayVal !== undefined ? overlayVal : baseVal;
    }
  }
  return out;
}

function setPath(obj, path, value) {
  const parts = path.split(".");
  let cursor = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const part = parts[i];
    if (typeof cursor[part] !== "object" || cursor[part] === null) {
      cursor[part] = {};
    }
    cursor = cursor[part];
  }
  cursor[parts[parts.length - 1]] = value;
}

const enPath = join(root, "messages", "en.json");
const en = JSON.parse(readFileSync(enPath, "utf8"));

// Patch English canonical strings for consent + brand + hero
setPath(en, "brand.logoAlt", "Aether Technologies");
setPath(en, "brand.novaIconAlt", "Nova AI OS");
setPath(
  en,
  "home.hero.status",
  "Building the intelligent computing systems of tomorrow.",
);
setPath(en, "home.hero.subtitle", "Aether Technologies builds intelligent operating systems, AI platforms, secure digital tools, cloud technologies, and developer systems for the next generation of computing.");

setPath(en, "cookies.banner.label", "Your privacy preferences");
setPath(en, "cookies.banner.title", "Your privacy preferences");
setPath(
  en,
  "cookies.banner.body",
  "We use essential technologies to operate this website. With your permission, we may also use analytics, personalization, and other optional technologies to understand site performance and improve your experience.",
);
setPath(
  en,
  "cookies.banner.summary",
  "Preferences · Essential preferences only until you choose.",
);
setPath(en, "cookies.banner.accept", "Accept all");
setPath(en, "cookies.banner.manage", "Manage preferences");
setPath(
  en,
  "cookies.banner.closeEssential",
  "Close and continue with essential preferences only",
);
setPath(en, "cookies.banner.cookiePolicyLink", "Cookie policy");
setPath(en, "cookies.banner.shortBody", "Essential preferences only until you choose.");
setPath(en, "cookies.banner.reject", "Reject non-essential");

setPath(en, "cookies.preferences.trigger", "Cookie preferences");
setPath(en, "cookies.preferences.manage", "Manage preferences");
setPath(en, "cookies.preferences.title", "Privacy preferences");
setPath(
  en,
  "cookies.preferences.description",
  "Choose which optional technologies may run on this device. Essential technologies always remain active.",
);
setPath(
  en,
  "cookies.preferences.storageNote",
  "Your choices are saved locally in this browser. Optional scripts do not load until you grant consent.",
);
setPath(en, "cookies.preferences.close", "Close");
setPath(en, "cookies.preferences.save", "Save preferences");
setPath(en, "cookies.preferences.acceptAll", "Accept all");
setPath(en, "cookies.preferences.rejectNonEssential", "Reject non-essential");
setPath(en, "cookies.preferences.cancel", "Cancel");
setPath(en, "cookies.preferences.alwaysOn", "Always on");
setPath(en, "cookies.preferences.showDetails", "Technical details");
setPath(en, "cookies.preferences.hideDetails", "Hide details");
setPath(en, "cookies.preferences.cookiePolicy", "Cookie policy");
setPath(en, "cookies.preferences.privacyPolicy", "Privacy policy");
setPath(en, "cookies.preferences.lastUpdated", "Consent model updated {date}");
setPath(
  en,
  "cookies.preferences.essential.title",
  "Essential",
);
setPath(
  en,
  "cookies.preferences.essential.body",
  "Required for security, navigation, language, theme, consent state, and basic website operation.",
);
setPath(
  en,
  "cookies.preferences.essential.details",
  "Includes locale, theme, and consent storage. Cannot be disabled.",
);
setPath(en, "cookies.preferences.necessary.title", "Essential");
setPath(
  en,
  "cookies.preferences.necessary.body",
  "Required for security, navigation, language, theme, consent state, and basic website operation.",
);
setPath(en, "cookies.preferences.analytics.title", "Analytics");
setPath(
  en,
  "cookies.preferences.analytics.body",
  "Used to understand aggregate website performance and usage.",
);
setPath(
  en,
  "cookies.preferences.analytics.details",
  "Disabled by default. No analytics scripts load until you enable this category.",
);
setPath(en, "cookies.preferences.personalization.title", "Personalization");
setPath(
  en,
  "cookies.preferences.personalization.body",
  "Used to remember optional preferences and tailor non-essential experiences.",
);
setPath(
  en,
  "cookies.preferences.personalization.details",
  "Disabled by default where consent is required.",
);
setPath(en, "cookies.preferences.marketing.title", "Marketing");
setPath(
  en,
  "cookies.preferences.marketing.body",
  "Used for campaign measurement or advertising integrations.",
);
setPath(
  en,
  "cookies.preferences.marketing.details",
  "Disabled by default. No marketing scripts load until you enable this category.",
);

setPath(en, "meta.cookiePolicy.title", "Cookie Policy");
setPath(
  en,
  "meta.cookiePolicy.description",
  "How Aether Technologies uses essential and optional technologies on this website.",
);
setPath(en, "meta.securityReporting.title", "Security Reporting");
setPath(
  en,
  "meta.securityReporting.description",
  "How to responsibly report security issues related to Aether Technologies properties.",
);

setPath(en, "cookiePolicyPage.hero.eyebrow", "Legal");
setPath(en, "cookiePolicyPage.hero.title", "Cookie Policy");
setPath(
  en,
  "cookiePolicyPage.hero.subtitle",
  "This policy explains essential and optional technologies used on the Aether Technologies website. It is a living draft pending legal review.",
);
setPath(en, "cookiePolicyPage.updated", "Last updated: 22 July 2026");
setPath(en, "cookiePolicyPage.sections.essential.title", "Essential technologies");
setPath(
  en,
  "cookiePolicyPage.sections.essential.body",
  "Essential technologies support security, navigation, language, theme, and consent state. They are required for the site to operate as intended.",
);
setPath(en, "cookiePolicyPage.sections.optional.title", "Optional technologies");
setPath(
  en,
  "cookiePolicyPage.sections.optional.body",
  "Analytics, personalization, and marketing technologies remain off until you grant consent. Closing the preference banner without accepting optional categories keeps essential-only behavior.",
);
setPath(en, "cookiePolicyPage.sections.manage.title", "Managing preferences");
setPath(
  en,
  "cookiePolicyPage.sections.manage.body",
  "You can reopen Cookie preferences from the site footer at any time. Clearing site data in your browser removes locally stored consent.",
);

setPath(en, "securityReportingPage.hero.eyebrow", "Trust");
setPath(en, "securityReportingPage.hero.title", "Security reporting");
setPath(
  en,
  "securityReportingPage.hero.subtitle",
  "If you believe you have found a security issue affecting Aether Technologies digital properties, we want to hear from you. A formal vulnerability disclosure program is planned.",
);
setPath(en, "securityReportingPage.status", "Program in preparation");
setPath(
  en,
  "securityReportingPage.body",
  "Until a dedicated reporting channel is published, use the contact form and select a security-related enquiry type. Do not include sensitive exploit details in public channels.",
);
setPath(en, "securityReportingPage.cta", "Contact security");

// Expand novaPage with additional chapter keys used by the upgraded page
setPath(en, "novaPage.hero.eyebrow", "Introducing Nova");
setPath(en, "novaPage.hero.title", "An operating system built around intelligence.");
setPath(
  en,
  "novaPage.hero.tagline",
  "A next-generation operating environment designed to reduce the distance between human intent and digital action.",
);
setPath(
  en,
  "novaPage.hero.subtitle",
  "Nova AI OS is Aether Technologies’ next-generation computing platform, designed to bring artificial intelligence, productivity, security, personalization, and connected experiences into one unified operating environment.",
);
setPath(en, "novaPage.hero.status", "In Development · Early Platform Preview");
setPath(en, "novaPage.hero.primaryCta", "Explore the vision");
setPath(en, "novaPage.hero.secondaryCta", "Join the preview list");
setPath(en, "novaPage.uiPreview.caption", "Concept interface — not a released product.");
setPath(en, "novaPage.uiPreview.label", "Concept interface");
setPath(en, "novaPage.intro.title", "Intelligence integrated across the system");
setPath(
  en,
  "novaPage.intro.body",
  "Nova is being designed as an operating environment where intelligence is integrated across the system rather than isolated inside a single application.",
);
setPath(en, "novaPage.desktop.title", "A calm, capable desktop experience");
setPath(
  en,
  "novaPage.desktop.body",
  "The Nova desktop vision centers on clarity, adaptive workspaces, and assistant-aware workflows — presented here as concept interfaces under active design.",
);
setPath(en, "novaPage.ai.title", "Nova AI");
setPath(
  en,
  "novaPage.ai.body",
  "System-wide assistance is intended to understand context, propose plans, and coordinate approved actions while keeping the user informed and in control.",
);
setPath(en, "novaPage.productivity.title", "Productivity without fragmentation");
setPath(
  en,
  "novaPage.productivity.body",
  "Documents, data, presentations, mail, and projects are designed to share context so one objective can become a connected set of outcomes.",
);
setPath(en, "novaPage.multitasking.title", "Multitasking and windows");
setPath(
  en,
  "novaPage.multitasking.body",
  "Window management, workspace switching, and snap layouts are part of the intended shell experience — calm, precise, and keyboard-friendly.",
);
setPath(en, "novaPage.personalization.title", "Personalization with clear controls");
setPath(
  en,
  "novaPage.personalization.body",
  "Themes, layouts, and adaptive organization are planned with transparent preferences — not hidden behavioral profiling.",
);
setPath(en, "novaPage.security.title", "Security and privacy by design");
setPath(
  en,
  "novaPage.security.body",
  "Identity, permissions, local and cloud AI options, and reversible actions are foundational design goals — not afterthoughts.",
);
setPath(en, "novaPage.store.title", "Applications and Nova Store");
setPath(
  en,
  "novaPage.store.body",
  "A future application catalog and publishing path are planned for developers and organizations. Availability timelines are not guaranteed.",
);
setPath(en, "novaPage.developers.title", "Built for developers");
setPath(
  en,
  "novaPage.developers.body",
  "SDK, APIs, design guidelines, and publishing workflows are in early concept as part of the Aether developer platform.",
);
setPath(en, "novaPage.enterprise.title", "Enterprise direction");
setPath(
  en,
  "novaPage.enterprise.body",
  "Managed identity, policy controls, deployment, and auditability are part of the intended enterprise architecture — described as direction, not a shipped suite.",
);
setPath(en, "novaPage.hardware.title", "Hardware compatibility");
setPath(
  en,
  "novaPage.hardware.body",
  "Compatibility targets will be published as the platform matures. No specific hardware products are claimed today.",
);
setPath(en, "novaPage.requirements.title", "Technical requirements");
setPath(
  en,
  "novaPage.requirements.body",
  "System requirements will be defined alongside platform milestones. Current materials are conceptual.",
);
setPath(en, "novaPage.roadmap.title", "Development status");
setPath(
  en,
  "novaPage.roadmap.body",
  "Nova AI OS is in development. Roadmaps are illustrative and gated by quality — not shipping commitments.",
);
setPath(en, "novaPage.waitlist.title", "Preview interest");
setPath(
  en,
  "novaPage.waitlist.body",
  "Register interest in early platform previews. Submissions require a configured backend before they can be delivered.",
);
setPath(en, "novaPage.faq.title", "Frequently asked questions");
setPath(en, "novaPage.faq.items.q1.question", "Is Nova AI OS available today?");
setPath(
  en,
  "novaPage.faq.items.q1.answer",
  "No. Nova AI OS is a flagship platform in development and is not generally available.",
);
setPath(en, "novaPage.faq.items.q2.question", "Is Nova the same as Aether?");
setPath(
  en,
  "novaPage.faq.items.q2.answer",
  "No. Aether Technologies is the parent company. Nova AI OS is its flagship product platform.",
);
setPath(en, "novaPage.faq.items.q3.question", "Will features shown in concept images ship unchanged?");
setPath(
  en,
  "novaPage.faq.items.q3.answer",
  "Concept interfaces illustrate direction. Features may change as research and engineering progress.",
);
setPath(en, "novaPage.finalCta.title", "Explore the Nova vision");
setPath(en, "novaPage.finalCta.body", "Discover how Nova fits within the broader Aether Technologies ecosystem.");
setPath(en, "novaPage.finalCta.primary", "Back to Aether");
setPath(en, "novaPage.finalCta.secondary", "Developer preview");

writeFileSync(enPath, `${JSON.stringify(en, null, 2)}\n`, "utf8");

const frOverrides = {
  brand: { logoAlt: "Aether Technologies", novaIconAlt: "Nova AI OS" },
  cookies: {
    banner: {
      label: "Vos préférences de confidentialité",
      title: "Vos préférences de confidentialité",
      body: "Nous utilisons des technologies essentielles pour faire fonctionner ce site. Avec votre permission, nous pouvons également utiliser des technologies d’analyse, de personnalisation et d’autres technologies optionnelles pour comprendre les performances du site et améliorer votre expérience.",
      summary: "Préférences · Essentielles uniquement jusqu’à votre choix.",
      accept: "Tout accepter",
      manage: "Gérer les préférences",
      closeEssential: "Fermer et continuer avec les préférences essentielles uniquement",
      cookiePolicyLink: "Politique relative aux cookies",
      shortBody: "Préférences essentielles uniquement jusqu’à votre choix.",
      reject: "Refuser les non essentiels",
    },
    preferences: {
      trigger: "Préférences cookies",
      manage: "Gérer les préférences",
      title: "Préférences de confidentialité",
      description:
        "Choisissez les technologies optionnelles autorisées sur cet appareil. Les technologies essentielles restent toujours actives.",
      storageNote:
        "Vos choix sont enregistrés localement dans ce navigateur. Les scripts optionnels ne se chargent pas avant votre consentement.",
      close: "Fermer",
      save: "Enregistrer les préférences",
      acceptAll: "Tout accepter",
      rejectNonEssential: "Refuser les non essentiels",
      cancel: "Annuler",
      alwaysOn: "Toujours actif",
      showDetails: "Détails techniques",
      hideDetails: "Masquer les détails",
      cookiePolicy: "Politique relative aux cookies",
      privacyPolicy: "Politique de confidentialité",
      lastUpdated: "Modèle de consentement mis à jour le {date}",
      essential: {
        title: "Essentiel",
        body: "Nécessaire à la sécurité, à la navigation, à la langue, au thème, à l’état de consentement et au fonctionnement de base du site.",
        details: "Inclut la langue, le thème et le stockage du consentement. Ne peut pas être désactivé.",
      },
      necessary: {
        title: "Essentiel",
        body: "Nécessaire à la sécurité, à la navigation, à la langue, au thème, à l’état de consentement et au fonctionnement de base du site.",
      },
      analytics: {
        title: "Analyse",
        body: "Utilisée pour comprendre les performances et l’usage agrégés du site.",
        details: "Désactivée par défaut. Aucun script d’analyse n’est chargé tant que vous n’activez pas cette catégorie.",
      },
      personalization: {
        title: "Personnalisation",
        body: "Utilisée pour mémoriser des préférences optionnelles et adapter des expériences non essentielles.",
        details: "Désactivée par défaut lorsque le consentement est requis.",
      },
      marketing: {
        title: "Marketing",
        body: "Utilisée pour la mesure de campagnes ou des intégrations publicitaires.",
        details: "Désactivée par défaut. Aucun script marketing n’est chargé tant que vous n’activez pas cette catégorie.",
      },
    },
  },
};

const arOverrides = {
  brand: { logoAlt: "Aether Technologies", novaIconAlt: "Nova AI OS" },
  cookies: {
    banner: {
      label: "تفضيلات الخصوصية",
      title: "تفضيلات الخصوصية",
      body: "نستخدم تقنيات أساسية لتشغيل هذا الموقع. وبموافقتك، قد نستخدم أيضًا تقنيات التحليلات والتخصيص وتقنيات اختيارية أخرى لفهم أداء الموقع وتحسين تجربتك.",
      summary: "التفضيلات · الأساسية فقط حتى تختار.",
      accept: "قبول الكل",
      manage: "إدارة التفضيلات",
      closeEssential: "إغلاق والمتابعة بالتفضيلات الأساسية فقط",
      cookiePolicyLink: "سياسة ملفات تعريف الارتباط",
      shortBody: "التفضيلات الأساسية فقط حتى تختار.",
      reject: "رفض غير الأساسية",
    },
    preferences: {
      trigger: "تفضيلات ملفات تعريف الارتباط",
      manage: "إدارة التفضيلات",
      title: "تفضيلات الخصوصية",
      description:
        "اختر التقنيات الاختيارية المسموح بتشغيلها على هذا الجهاز. تظل التقنيات الأساسية نشطة دائمًا.",
      storageNote:
        "تُحفظ اختياراتك محليًا في هذا المتصفح. لا تُحمَّل البرامج النصية الاختيارية قبل منح الموافقة.",
      close: "إغلاق",
      save: "حفظ التفضيلات",
      acceptAll: "قبول الكل",
      rejectNonEssential: "رفض غير الأساسية",
      cancel: "إلغاء",
      alwaysOn: "دائمًا مفعّل",
      showDetails: "تفاصيل تقنية",
      hideDetails: "إخفاء التفاصيل",
      cookiePolicy: "سياسة ملفات تعريف الارتباط",
      privacyPolicy: "سياسة الخصوصية",
      lastUpdated: "تم تحديث نموذج الموافقة في {date}",
      essential: {
        title: "أساسية",
        body: "مطلوبة للأمان والتنقل واللغة والمظهر وحالة الموافقة وتشغيل الموقع الأساسي.",
        details: "تشمل اللغة والمظهر وتخزين الموافقة. لا يمكن تعطيلها.",
      },
      necessary: {
        title: "أساسية",
        body: "مطلوبة للأمان والتنقل واللغة والمظهر وحالة الموافقة وتشغيل الموقع الأساسي.",
      },
      analytics: {
        title: "التحليلات",
        body: "تُستخدم لفهم أداء الموقع واستخدامه بشكل مجمّع.",
        details: "معطّلة افتراضيًا. لا تُحمَّل نصوص التحليلات حتى تفعّل هذه الفئة.",
      },
      personalization: {
        title: "التخصيص",
        body: "تُستخدم لتذكر تفضيلات اختيارية وتكييف تجارب غير أساسية.",
        details: "معطّلة افتراضيًا حيث يلزم الحصول على الموافقة.",
      },
      marketing: {
        title: "التسويق",
        body: "تُستخدم لقياس الحملات أو تكاملات الإعلان.",
        details: "معطّلة افتراضيًا. لا تُحمَّل نصوص التسويق حتى تفعّل هذه الفئة.",
      },
    },
  },
};

const heOverrides = {
  brand: { logoAlt: "Aether Technologies", novaIconAlt: "Nova AI OS" },
  cookies: {
    banner: {
      label: "העדפות הפרטיות שלך",
      title: "העדפות הפרטיות שלך",
      body: "אנו משתמשים בטכנולוגיות חיוניות להפעלת האתר. בהסכמתך, אנו עשויים להשתמש גם באנליטיקה, התאמה אישית וטכנולוגיות אופציונליות אחרות כדי להבין את ביצועי האתר ולשפר את החוויה.",
      summary: "העדפות · חיוניות בלבד עד שתבחר.",
      accept: "קבל הכל",
      manage: "ניהול העדפות",
      closeEssential: "סגור והמשך עם העדפות חיוניות בלבד",
      cookiePolicyLink: "מדיניות עוגיות",
      shortBody: "העדפות חיוניות בלבד עד שתבחר.",
      reject: "דחה שאינן חיוניות",
    },
    preferences: {
      trigger: "העדפות עוגיות",
      manage: "ניהול העדפות",
      title: "העדפות פרטיות",
      description:
        "בחר אילו טכנולוגיות אופציונליות מורשות לפעול במכשיר זה. טכנולוגיות חיוניות נשארות פעילות תמיד.",
      storageNote:
        "הבחירות נשמרות מקומית בדפדפן זה. סקריפטים אופציונליים אינם נטענים לפני מתן הסכמה.",
      close: "סגור",
      save: "שמור העדפות",
      acceptAll: "קבל הכל",
      rejectNonEssential: "דחה שאינן חיוניות",
      cancel: "ביטול",
      alwaysOn: "תמיד פעיל",
      showDetails: "פרטים טכניים",
      hideDetails: "הסתר פרטים",
      cookiePolicy: "מדיניות עוגיות",
      privacyPolicy: "מדיניות פרטיות",
      lastUpdated: "מודל ההסכמה עודכן ב־{date}",
      essential: {
        title: "חיוני",
        body: "נדרש לאבטחה, ניווט, שפה, ערכת נושא, מצב הסכמה ותפעול בסיסי של האתר.",
        details: "כולל שפה, ערכת נושא ואחסון הסכמה. לא ניתן לכבות.",
      },
      necessary: {
        title: "חיוני",
        body: "נדרש לאבטחה, ניווט, שפה, ערכת נושא, מצב הסכמה ותפעול בסיסי של האתר.",
      },
      analytics: {
        title: "אנליטיקה",
        body: "משמשת להבנת ביצועים ושימוש מצטברים באתר.",
        details: "כבויה כברירת מחדל. אין טעינת סקריפטי אנליטיקה לפני הפעלת קטגוריה זו.",
      },
      personalization: {
        title: "התאמה אישית",
        body: "משמשת לזכירת העדפות אופציונליות ולהתאמת חוויות שאינן חיוניות.",
        details: "כבויה כברירת מחדל כאשר נדרשת הסכמה.",
      },
      marketing: {
        title: "שיווק",
        body: "משמשת למדידת קמפיינים או אינטגרציות פרסום.",
        details: "כבויה כברירת מחדל. אין טעינת סקריפטי שיווק לפני הפעלת קטגוריה זו.",
      },
    },
  },
};

function applyOverrides(base, overrides) {
  return deepMergeStructure(base, overrides);
}

for (const locale of locales) {
  const path = join(root, "messages", `${locale}.json`);
  const existing = existsSync(path)
    ? JSON.parse(readFileSync(path, "utf8"))
    : {};
  let merged = deepMergeStructure(en, existing);

  if (locale === "fr") merged = applyOverrides(merged, frOverrides);
  if (locale === "ar") merged = applyOverrides(merged, arOverrides);
  if (locale === "he") merged = applyOverrides(merged, heOverrides);

  writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
  console.log(`Wrote messages/${locale}.json`);
}

console.log("Locale bootstrap complete.");
