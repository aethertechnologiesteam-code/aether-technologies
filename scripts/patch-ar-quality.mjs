import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function set(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (typeof cur[parts[i]] !== "object" || cur[parts[i]] === null) {
      cur[parts[i]] = {};
    }
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function deepMerge(base, overlay) {
  const out = { ...base };
  for (const [k, v] of Object.entries(overlay)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = deepMerge(base[k] && typeof base[k] === "object" ? base[k] : {}, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

const enPath = join(root, "messages", "en.json");
const arPath = join(root, "messages", "ar.json");
const en = JSON.parse(readFileSync(enPath, "utf8"));
const ar = JSON.parse(readFileSync(arPath, "utf8"));

// English keys required by redesigned newsletter
set(en, "forms.newsletter.fields.emailPlaceholder", "name@company.com");
set(en, "forms.newsletter.submitting", "Submitting…");
set(en, "forms.newsletter.privacyNote", "We only use your email for the updates you request. You can unsubscribe at any time.");
set(en, "footer.newsletter.title", "Stay informed");
set(en, "footer.newsletter.body", "Product direction and company updates from Aether Technologies. Submissions are validated locally until a delivery service is connected.");

const arPatch = {
  common: {
    skipToContent: "تخطّي إلى المحتوى",
    theme: "المظهر",
    light: "فاتح",
    dark: "داكن",
    system: "النظام",
    language: "اللغة",
    conceptInterface: "واجهة مفهومية",
    productStatus: "حالة المنتج",
    learnMore: "اعرف المزيد",
    backHome: "العودة إلى الصفحة الرئيسية",
    submit: "إرسال",
    loading: "جارٍ التحميل…",
    required: "مطلوب",
    optional: "اختياري",
    cancel: "إلغاء",
    continue: "متابعة",
    close: "إغلاق",
    open: "فتح",
    next: "التالي",
    previous: "السابق",
    readMore: "اقرأ المزيد",
    viewAll: "عرض الكل",
  },
  brand: {
    logoAlt: "Aether Technologies",
    novaIconAlt: "Nova AI OS",
  },
  nav: {
    products: "المنتجات",
    solutions: "الحلول",
    innovation: "الابتكار",
    developers: "المطوّرون",
    company: "الشركة",
    support: "الدعم",
    exploreNova: "استكشف Nova",
    search: "بحث",
    mainNavigation: "التنقل الرئيسي",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
  },
  home: {
    hero: {
      label: "أساس جديد للحوسبة الذكية.",
      eyebrow: "Aether Technologies",
      title: "تقنية تُعاد صياغتها حول الذكاء.",
      subtitle:
        "تطوّر Aether Technologies أنظمة تشغيل ذكية، ومنصات للذكاء الاصطناعي، وأدوات رقمية آمنة، وتقنيات سحابية، وأنظمة للمطوّرين من أجل الجيل القادم من الحوسبة.",
      primaryCta: "اكتشف Aether",
      secondaryCta: "استكشف Nova",
      status: "نبني أنظمة الحوسبة الذكية للغد.",
    },
    intro: {
      eyebrow: "Aether Technologies",
      title: "أساس جديد للحوسبة الذكية.",
      body: "تبني Aether Technologies منظومة تقنية مترابطة يعمل فيها الذكاء الاصطناعي والبرمجيات والبنية السحابية والأمن والتجارب الرقمية ضمن منصة موحّدة.",
    },
    ecosystem: {
      eyebrow: "المنظومة التقنية",
      title: "شركة واحدة. منظومة تقنية مترابطة.",
      body: "من أنظمة التشغيل والذكاء الاصطناعي إلى البنية السحابية والإنتاجية والأمن ومنصات المطوّرين — تبني Aether Technologies طبقات بيئة حوسبة موحّدة.",
    },
    nova: {
      eyebrow: "نقدّم Nova",
      title: "نظام تشغيل مبني حول الذكاء.",
      body: "Nova AI OS هي منصة الحوسبة من الجيل التالي لدى Aether، مصممة لدمج الذكاء الاصطناعي والإنتاجية والأمن والتخصيص والتجارب المتصلة في بيئة تشغيل موحّدة.",
      primaryCta: "استكشف Nova",
      secondaryCta: "اطّلع على الرؤية",
      status: "قيد التطوير",
      previewLabel: "معاينة المنصة",
      supporting:
        "يُصمَّم Nova كبيئة تشغيل يُدمج فيها الذكاء عبر النظام بدل عزله داخل تطبيق واحد.",
    },
  },
  cookies: {
    banner: {
      label: "تفضيلات الخصوصية",
      title: "تفضيلات الخصوصية",
      body: "نستخدم تقنيات أساسية لتشغيل هذا الموقع. وبموافقتك، قد نستخدم أيضًا تقنيات التحليلات والتخصيص وتقنيات اختيارية أخرى لفهم أداء الموقع وتحسين تجربتك.",
      summary: "التفضيلات · الأساسية فقط إلى أن تختار.",
      accept: "قبول الكل",
      manage: "إدارة التفضيلات",
      closeEssential: "إغلاق والمتابعة بالتفضيلات الأساسية فقط",
      cookiePolicyLink: "سياسة ملفات تعريف الارتباط",
      shortBody: "التفضيلات الأساسية فقط إلى أن تختار.",
      reject: "رفض غير الأساسية",
    },
    preferences: {
      trigger: "تفضيلات ملفات تعريف الارتباط",
      manage: "إدارة التفضيلات",
      title: "تفضيلات الخصوصية",
      description:
        "اختر التقنيات الاختيارية المسموح بتشغيلها على هذا الجهاز. تظل التقنيات الأساسية نشطة دائمًا.",
      storageNote:
        "تُحفظ اختياراتك محليًا في هذا المتصفح. لا تُحمَّل البرامج الاختيارية قبل منح الموافقة.",
      close: "إغلاق",
      save: "حفظ التفضيلات",
      acceptAll: "قبول الكل",
      rejectNonEssential: "رفض غير الأساسية",
      cancel: "إلغاء",
      alwaysOn: "دائمًا مفعّل",
      showDetails: "التفاصيل التقنية",
      hideDetails: "إخفاء التفاصيل",
      cookiePolicy: "سياسة ملفات تعريف الارتباط",
      privacyPolicy: "سياسة الخصوصية",
      lastUpdated: "آخر تحديث لنموذج الموافقة: {date}",
      essential: {
        title: "أساسية",
        body: "مطلوبة للأمان والتنقّل واللغة والمظهر وحالة الموافقة وتشغيل الموقع الأساسي.",
        details: "تشمل اللغة والمظهر وتخزين الموافقة. لا يمكن تعطيلها.",
      },
      necessary: {
        title: "أساسية",
        body: "مطلوبة للأمان والتنقّل واللغة والمظهر وحالة الموافقة وتشغيل الموقع الأساسي.",
      },
      analytics: {
        title: "التحليلات",
        body: "تُستخدم لفهم أداء الموقع واستخدامه بشكل مجمّع.",
        details: "معطّلة افتراضيًا. لا تُحمَّل أدوات التحليلات حتى تفعّل هذه الفئة.",
      },
      personalization: {
        title: "التخصيص",
        body: "تُستخدم لتذكر تفضيلات اختيارية وتكييف تجارب غير أساسية.",
        details: "معطّلة افتراضيًا حيث يلزم الحصول على الموافقة.",
      },
      marketing: {
        title: "التسويق",
        body: "تُستخدم لقياس الحملات أو تكاملات الإعلان.",
        details: "معطّلة افتراضيًا. لا تُحمَّل أدوات التسويق حتى تفعّل هذه الفئة.",
      },
    },
  },
  footer: {
    products: "المنتجات",
    developers: "المطوّرون",
    company: "الشركة",
    resources: "الموارد",
    trust: "الثقة",
    legal: "الشؤون القانونية",
    privacy: "الخصوصية",
    terms: "شروط الاستخدام",
    cookies: "سياسة ملفات تعريف الارتباط",
    legalContact: "التواصل القانوني",
    navigationLabel: "تنقل التذييل",
    tagline: "نبني أنظمة ذكية لعصر الحوسبة القادم.",
    supporting: "الشركة المطوّرة لـ Nova AI OS.",
    productStatus:
      "Nova AI OS منصة مفهومية قيد التطوير. لا يدّعي هذا الموقع توفر منتج عام أو شهادات أو قاعدة عملاء.",
    copyright: "© 2026 Aether Technologies. جميع الحقوق محفوظة.",
    statusLabel: "منصة مفهومية",
    languageNote: "يمكن تغيير اللغة والمظهر من رأس الموقع. اللغة الحالية: {language}.",
    trademarks: "إرشادات العلامات التجارية",
    acceptableUse: "الاستخدام المقبول",
    securityReporting: "الإبلاغ الأمني",
    newsletter: {
      title: "ابقَ على اطلاع",
      body: "اتجاهات المنتج وتحديثات الشركة من Aether Technologies. يتم التحقق من الإرسالات محليًا إلى أن تُربط خدمة الإرسال.",
    },
  },
  forms: {
    newsletter: {
      note: "يتطلب الاشتراك في النشرة ربط خدمة خلفية. إلى ذلك الحين، يتم التحقق محليًا ونعرض حالة واضحة بعدم الاتصال.",
      fields: {
        email: "البريد الإلكتروني",
        emailPlaceholder: "name@company.com",
        consentPrefix: "أوافق على تلقي التحديثات وقد اطّلعت على",
        privacyLink: "إشعار الخصوصية",
        consentSuffix: ".",
      },
      submit: "اشترك",
      submitting: "جارٍ الإرسال…",
      privacyNote:
        "نستخدم بريدك فقط للتحديثات التي تطلبها. يمكنك إلغاء الاشتراك في أي وقت.",
      backendDisconnected:
        "خدمة النشرة غير متصلة بعد. تم التحقق من طلبك محليًا دون حفظه.",
      success: "تم استلام الاشتراك. سنؤكد عندما تُربط الخدمة.",
    },
  },
  search: {
    title: "بحث",
    inputLabel: "ابحث في الموقع",
    placeholder: "ابحث في المنتجات أو الوثائق أو الأبحاث أو الدعم…",
    hint: "فهرس معاينة منظم — البحث الكامل غير متصل بعد.",
    close: "إغلاق البحث",
    noResults: "لا توجد نتائج في فهرس المعاينة.",
    footerNote:
      "تستخدم هذه النافذة فهرسًا مؤقتًا. قد تظهر بعض الصفحات كمعاينة إلى حين اكتمال المحتوى.",
  },
};

const nextEn = { ...en };
set(nextEn, "forms.newsletter.fields.emailPlaceholder", "name@company.com");
set(nextEn, "forms.newsletter.submitting", "Submitting…");
set(
  nextEn,
  "forms.newsletter.privacyNote",
  "We only use your email for the updates you request. You can unsubscribe at any time.",
);

writeFileSync(enPath, `${JSON.stringify(nextEn, null, 2)}\n`, "utf8");

const nextAr = deepMerge(ar, arPatch);
// Ensure new newsletter keys exist even if nested merge missed leaf defaults from en
nextAr.forms = nextAr.forms || {};
nextAr.forms.newsletter = deepMerge(nextEn.forms.newsletter, arPatch.forms.newsletter);

writeFileSync(arPath, `${JSON.stringify(nextAr, null, 2)}\n`, "utf8");

// Sync structure to other locales from en, preserving existing translations
const locales = ["he", "fr", "es", "de", "it", "pt-BR", "tr", "ja", "ko", "zh-CN"];

function syncStructure(base, overlay) {
  const out = {};
  for (const key of Object.keys(base)) {
    const baseVal = base[key];
    const overlayVal = overlay?.[key];
    if (baseVal !== null && typeof baseVal === "object" && !Array.isArray(baseVal)) {
      out[key] = syncStructure(
        baseVal,
        typeof overlayVal === "object" && overlayVal !== null ? overlayVal : {},
      );
    } else {
      out[key] = overlayVal !== undefined ? overlayVal : baseVal;
    }
  }
  return out;
}

for (const locale of locales) {
  const path = join(root, "messages", `${locale}.json`);
  const current = JSON.parse(readFileSync(path, "utf8"));
  writeFileSync(path, `${JSON.stringify(syncStructure(nextEn, current), null, 2)}\n`, "utf8");
}

// Also resync ar to en structure so no keys are missing
writeFileSync(
  arPath,
  `${JSON.stringify(syncStructure(nextEn, nextAr), null, 2)}\n`,
  "utf8",
);

console.log("Patched EN newsletter keys + professional AR UI copy; synced locales.");
