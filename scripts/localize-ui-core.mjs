/**
 * Ensures core UI strings exist in every locale with natural professional copy
 * for en/ar/he/fr and solid native translations for remaining locales.
 */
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

function deepMerge(base, overlay) {
  const out = { ...base };
  for (const [k, v] of Object.entries(overlay)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = deepMerge(
        base[k] && typeof base[k] === "object" ? base[k] : {},
        v,
      );
    } else {
      out[k] = v;
    }
  }
  return out;
}

const enPath = join(root, "messages", "en.json");
const en = JSON.parse(readFileSync(enPath, "utf8"));
set(en, "common.enlargeImage", "Enlarge");
set(en, "common.closeDialog", "Close dialog");
set(
  en,
  "home.hero.status",
  "Building the intelligent computing systems of tomorrow.",
);
writeFileSync(enPath, `${JSON.stringify(en, null, 2)}\n`, "utf8");

const patches = {
  ar: {
    common: {
      enlargeImage: "تكبير",
      closeDialog: "إغلاق النافذة",
      language: "اللغة",
      theme: "المظهر",
      learnMore: "اعرف المزيد",
      conceptInterface: "واجهة مفهومية",
    },
    home: {
      hero: {
        title: "تقنية تُعاد صياغتها حول الذكاء.",
        subtitle:
          "تطوّر Aether Technologies أنظمة تشغيل ذكية، ومنصات للذكاء الاصطناعي، وأدوات رقمية آمنة، وتقنيات سحابية، وأنظمة للمطوّرين من أجل الجيل القادم من الحوسبة.",
        primaryCta: "اكتشف Aether",
        secondaryCta: "استكشف Nova",
        status: "نبني أنظمة الحوسبة الذكية للغد.",
      },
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
    },
  },
  he: {
    common: {
      enlargeImage: "הגדל",
      closeDialog: "סגור חלון",
      language: "שפה",
      theme: "ערכת נושא",
      learnMore: "למידע נוסף",
      conceptInterface: "ממשק קונספט",
    },
    home: {
      hero: {
        title: "טכנולוגיה שעוצבה מחדש סביב בינה.",
        subtitle:
          "Aether Technologies בונה מערכות הפעלה חכמות, פלטפורמות AI, כלים דיגיטליים מאובטחים, טכנולוגיות ענן ומערכות למפתחים עבור הדור הבא של המחשוב.",
        primaryCta: "גלו את Aether",
        secondaryCta: "חקרו את Nova",
        status: "בונים את מערכות המחשוב החכמות של מחר.",
      },
    },
    nav: {
      products: "מוצרים",
      solutions: "פתרונות",
      innovation: "חדשנות",
      developers: "מפתחים",
      company: "החברה",
      support: "תמיכה",
      exploreNova: "חקרו את Nova",
      search: "חיפוש",
      mainNavigation: "ניווט ראשי",
    },
    cookies: {
      banner: {
        title: "העדפות הפרטיות שלך",
        accept: "קבל הכל",
        manage: "ניהול העדפות",
        closeEssential: "סגור והמשך עם העדפות חיוניות בלבד",
      },
    },
  },
  fr: {
    common: {
      enlargeImage: "Agrandir",
      closeDialog: "Fermer la fenêtre",
      language: "Langue",
      theme: "Thème",
      learnMore: "En savoir plus",
      conceptInterface: "Interface conceptuelle",
    },
    home: {
      hero: {
        title: "La technologie, repensée autour de l’intelligence.",
        subtitle:
          "Aether Technologies conçoit des systèmes d’exploitation intelligents, des plateformes d’IA, des outils numériques sécurisés, des technologies cloud et des systèmes pour développeurs pour la prochaine génération de l’informatique.",
        primaryCta: "Découvrir Aether",
        secondaryCta: "Explorer Nova",
        status: "Nous construisons les systèmes informatiques intelligents de demain.",
      },
    },
    nav: {
      products: "Produits",
      solutions: "Solutions",
      innovation: "Innovation",
      developers: "Développeurs",
      company: "Entreprise",
      support: "Assistance",
      exploreNova: "Explorer Nova",
      search: "Rechercher",
      mainNavigation: "Navigation principale",
    },
    cookies: {
      banner: {
        title: "Vos préférences de confidentialité",
        accept: "Tout accepter",
        manage: "Gérer les préférences",
        closeEssential: "Fermer et continuer avec les préférences essentielles uniquement",
      },
    },
  },
  es: {
    common: {
      enlargeImage: "Ampliar",
      closeDialog: "Cerrar diálogo",
      language: "Idioma",
      theme: "Tema",
      learnMore: "Más información",
      conceptInterface: "Interfaz conceptual",
      skipToContent: "Saltar al contenido",
    },
    home: {
      hero: {
        eyebrow: "Aether Technologies",
        title: "Tecnología reinventada en torno a la inteligencia.",
        subtitle:
          "Aether Technologies desarrolla sistemas operativos inteligentes, plataformas de IA, herramientas digitales seguras, tecnologías en la nube y sistemas para desarrolladores para la próxima generación de la informática.",
        primaryCta: "Descubrir Aether",
        secondaryCta: "Explorar Nova",
        status: "Construyendo los sistemas informáticos inteligentes del mañana.",
      },
      intro: {
        title: "Una nueva base para la informática inteligente.",
        body: "Aether Technologies está construyendo un ecosistema tecnológico conectado en el que la inteligencia artificial, el software, la infraestructura en la nube, la seguridad y las experiencias digitales funcionan como una plataforma unificada.",
      },
      nova: {
        title: "Un sistema operativo construido en torno a la inteligencia.",
        primaryCta: "Explorar Nova",
        secondaryCta: "Ver la visión",
        status: "En desarrollo",
      },
    },
    nav: {
      products: "Productos",
      solutions: "Soluciones",
      innovation: "Innovación",
      developers: "Desarrolladores",
      company: "Empresa",
      support: "Soporte",
      exploreNova: "Explorar Nova",
      search: "Buscar",
      mainNavigation: "Navegación principal",
    },
    cookies: {
      banner: {
        title: "Sus preferencias de privacidad",
        body: "Utilizamos tecnologías esenciales para operar este sitio. Con su permiso, también podemos usar analítica, personalización y otras tecnologías opcionales para entender el rendimiento del sitio y mejorar su experiencia.",
        summary: "Preferencias · Solo esenciales hasta que elija.",
        accept: "Aceptar todo",
        manage: "Administrar preferencias",
        closeEssential: "Cerrar y continuar solo con preferencias esenciales",
        cookiePolicyLink: "Política de cookies",
      },
    },
    footer: {
      tagline: "Construyendo sistemas inteligentes para la próxima era de la informática.",
      copyright: "© 2026 Aether Technologies. Todos los derechos reservados.",
      newsletter: {
        title: "Manténgase informado",
        body: "Dirección de producto y novedades de Aether Technologies. Los envíos se validan localmente hasta conectar un servicio de entrega.",
      },
    },
    forms: {
      newsletter: {
        fields: {
          email: "Correo electrónico",
          emailPlaceholder: "nombre@empresa.com",
          consentPrefix: "Acepto recibir actualizaciones y he leído el",
          privacyLink: "aviso de privacidad",
          consentSuffix: ".",
        },
        submit: "Suscribirse",
        submitting: "Enviando…",
        privacyNote:
          "Usamos su correo solo para las actualizaciones que solicita. Puede cancelar la suscripción en cualquier momento.",
      },
    },
  },
  de: {
    common: {
      enlargeImage: "Vergrößern",
      closeDialog: "Dialog schließen",
      language: "Sprache",
      theme: "Design",
      learnMore: "Mehr erfahren",
      conceptInterface: "Konzeptoberfläche",
      skipToContent: "Zum Inhalt springen",
    },
    home: {
      hero: {
        title: "Technologie, neu gedacht rund um Intelligenz.",
        subtitle:
          "Aether Technologies entwickelt intelligente Betriebssysteme, KI-Plattformen, sichere digitale Werkzeuge, Cloud-Technologien und Entwicklersysteme für die nächste Generation des Computing.",
        primaryCta: "Aether entdecken",
        secondaryCta: "Nova erkunden",
        status: "Wir bauen die intelligenten Computersysteme von morgen.",
      },
    },
    nav: {
      products: "Produkte",
      solutions: "Lösungen",
      innovation: "Innovation",
      developers: "Entwickler",
      company: "Unternehmen",
      support: "Support",
      exploreNova: "Nova erkunden",
      search: "Suchen",
      mainNavigation: "Hauptnavigation",
    },
    cookies: {
      banner: {
        title: "Ihre Datenschutz­einstellungen",
        accept: "Alle akzeptieren",
        manage: "Einstellungen verwalten",
        closeEssential: "Schließen und nur mit wesentlichen Einstellungen fortfahren",
      },
    },
    forms: {
      newsletter: {
        fields: {
          email: "E-Mail",
          consentPrefix: "Ich stimme dem Erhalt von Updates zu und habe die",
          privacyLink: "Datenschutzhinweise",
          consentSuffix: " gelesen.",
        },
        submit: "Abonnieren",
      },
    },
  },
  it: {
    common: {
      enlargeImage: "Ingrandisci",
      language: "Lingua",
      theme: "Tema",
      learnMore: "Scopri di più",
      conceptInterface: "Interfaccia concettuale",
    },
    home: {
      hero: {
        title: "Tecnologia ripensata intorno all’intelligenza.",
        subtitle:
          "Aether Technologies sviluppa sistemi operativi intelligenti, piattaforme di IA, strumenti digitali sicuri, tecnologie cloud e sistemi per sviluppatori per la prossima generazione del computing.",
        primaryCta: "Scopri Aether",
        secondaryCta: "Esplora Nova",
        status: "Costruiamo i sistemi di computing intelligenti di domani.",
      },
    },
    nav: {
      products: "Prodotti",
      solutions: "Soluzioni",
      innovation: "Innovazione",
      developers: "Sviluppatori",
      company: "Azienda",
      support: "Supporto",
      exploreNova: "Esplora Nova",
      search: "Cerca",
    },
    cookies: {
      banner: {
        title: "Le tue preferenze sulla privacy",
        accept: "Accetta tutto",
        manage: "Gestisci preferenze",
      },
    },
  },
  "pt-BR": {
    common: {
      enlargeImage: "Ampliar",
      language: "Idioma",
      theme: "Tema",
      learnMore: "Saiba mais",
      conceptInterface: "Interface conceitual",
    },
    home: {
      hero: {
        title: "Tecnologia reinventada em torno da inteligência.",
        subtitle:
          "A Aether Technologies desenvolve sistemas operacionais inteligentes, plataformas de IA, ferramentas digitais seguras, tecnologias em nuvem e sistemas para desenvolvedores para a próxima geração da computação.",
        primaryCta: "Descobrir a Aether",
        secondaryCta: "Explorar a Nova",
        status: "Construindo os sistemas de computação inteligentes de amanhã.",
      },
    },
    nav: {
      products: "Produtos",
      solutions: "Soluções",
      innovation: "Inovação",
      developers: "Desenvolvedores",
      company: "Empresa",
      support: "Suporte",
      exploreNova: "Explorar a Nova",
      search: "Pesquisar",
    },
    cookies: {
      banner: {
        title: "Suas preferências de privacidade",
        accept: "Aceitar tudo",
        manage: "Gerenciar preferências",
      },
    },
  },
  tr: {
    common: {
      enlargeImage: "Büyüt",
      language: "Dil",
      theme: "Tema",
      learnMore: "Daha fazla bilgi",
      conceptInterface: "Kavramsal arayüz",
    },
    home: {
      hero: {
        title: "Zekâ etrafında yeniden tasarlanan teknoloji.",
        subtitle:
          "Aether Technologies, bilgisayarların yeni nesli için akıllı işletim sistemleri, yapay zekâ platformları, güvenli dijital araçlar, bulut teknolojileri ve geliştirici sistemleri geliştirir.",
        primaryCta: "Aether’i keşfedin",
        secondaryCta: "Nova’yı keşfedin",
        status: "Yarının akıllı bilgisayar sistemlerini inşa ediyoruz.",
      },
    },
    nav: {
      products: "Ürünler",
      solutions: "Çözümler",
      innovation: "İnovasyon",
      developers: "Geliştiriciler",
      company: "Şirket",
      support: "Destek",
      exploreNova: "Nova’yı keşfedin",
      search: "Ara",
    },
    cookies: {
      banner: {
        title: "Gizlilik tercihleriniz",
        accept: "Tümünü kabul et",
        manage: "Tercihleri yönet",
      },
    },
  },
  ja: {
    common: {
      enlargeImage: "拡大",
      language: "言語",
      theme: "テーマ",
      learnMore: "詳しく見る",
      conceptInterface: "コンセプト UI",
    },
    home: {
      hero: {
        title: "知性を中心に再設計されたテクノロジー。",
        subtitle:
          "Aether Technologies は、次世代のコンピューティングに向けて、インテリジェントなオペレーティングシステム、AI プラットフォーム、セキュアなデジタルツール、クラウド技術、開発者向けシステムを構築しています。",
        primaryCta: "Aether を知る",
        secondaryCta: "Nova を見る",
        status: "明日のインテリジェント・コンピューティングを構築しています。",
      },
    },
    nav: {
      products: "製品",
      solutions: "ソリューション",
      innovation: "イノベーション",
      developers: "開発者",
      company: "企業情報",
      support: "サポート",
      exploreNova: "Nova を見る",
      search: "検索",
    },
    cookies: {
      banner: {
        title: "プライバシー設定",
        accept: "すべて許可",
        manage: "設定を管理",
      },
    },
  },
  ko: {
    common: {
      enlargeImage: "확대",
      language: "언어",
      theme: "테마",
      learnMore: "자세히 보기",
      conceptInterface: "컨셉 인터페이스",
    },
    home: {
      hero: {
        title: "지능을 중심으로 다시 설계된 기술.",
        subtitle:
          "Aether Technologies는 차세대 컴퓨팅을 위해 지능형 운영체제, AI 플랫폼, 안전한 디지털 도구, 클라우드 기술, 개발자 시스템을 구축합니다.",
        primaryCta: "Aether 알아보기",
        secondaryCta: "Nova 살펴보기",
        status: "내일의 지능형 컴퓨팅 시스템을 구축하고 있습니다.",
      },
    },
    nav: {
      products: "제품",
      solutions: "솔루션",
      innovation: "혁신",
      developers: "개발자",
      company: "회사",
      support: "지원",
      exploreNova: "Nova 살펴보기",
      search: "검색",
    },
    cookies: {
      banner: {
        title: "개인정보 기본 설정",
        accept: "모두 허용",
        manage: "설정 관리",
      },
    },
  },
  "zh-CN": {
    common: {
      enlargeImage: "放大",
      language: "语言",
      theme: "主题",
      learnMore: "了解更多",
      conceptInterface: "概念界面",
    },
    home: {
      hero: {
        title: "以智能为核心重新构想的技术。",
        subtitle:
          "Aether Technologies 正在构建智能操作系统、AI 平台、安全数字工具、云技术和开发者系统，面向下一代计算。",
        primaryCta: "探索 Aether",
        secondaryCta: "了解 Nova",
        status: "正在构建面向未来的智能计算系统。",
      },
    },
    nav: {
      products: "产品",
      solutions: "解决方案",
      innovation: "创新",
      developers: "开发者",
      company: "公司",
      support: "支持",
      exploreNova: "了解 Nova",
      search: "搜索",
    },
    cookies: {
      banner: {
        title: "您的隐私偏好",
        accept: "全部接受",
        manage: "管理偏好",
      },
    },
  },
};

for (const [locale, patch] of Object.entries(patches)) {
  const path = join(root, "messages", `${locale}.json`);
  const current = JSON.parse(readFileSync(path, "utf8"));
  const merged = syncStructure(en, deepMerge(current, patch));
  writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
  console.log(`Localized core UI: ${locale}`);
}

// Keep remaining locales structure-synced to en (already covered above for all in patches)
console.log("Done.");
