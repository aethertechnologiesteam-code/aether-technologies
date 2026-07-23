/**
 * Applies high-priority Arabic and Hebrew Academy translations over English scaffolds.
 * Preserves key structure and ICU placeholders.
 */
import fs from "node:fs";

function set(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== "object") cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts.at(-1)] = value;
}

function apply(locale, pairs) {
  const path = `messages/${locale}.json`;
  const data = JSON.parse(fs.readFileSync(path, "utf8"));
  for (const [key, value] of Object.entries(pairs)) {
    set(data, key, value);
  }
  fs.writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`${locale}: applied ${Object.keys(pairs).length} translations`);
}

const ar = {
  "academy.chrome.division": "قسم من Aether Technologies",
  "academy.chrome.academyHome": "الصفحة الرئيسية لـ Aether Academy",
  "academy.chrome.navigationLabel": "تنقل الأكاديمية",
  "academy.chrome.corporateSite": "Aether Technologies",
  "academy.chrome.openMenu": "فتح قائمة الأكاديمية",
  "academy.chrome.closeMenu": "إغلاق قائمة الأكاديمية",
  "academy.chrome.footerContext":
    "Aether Academy قسم لتطوير القوى العاملة والتعليم تابع لـ Aether Technologies. استخدم «اعثر على مسارك» للإرشاد أو جهّز طلب التقديم عندما تكون مستعدًا.",
  "academy.chrome.findPathCta": "اعثر على مسارك",
  "academy.chrome.applyCta": "قدّم طلبًا",
  "academy.chrome.nav.programs": "البرامج",
  "academy.chrome.nav.learningPaths": "مسارات التعلم",
  "academy.chrome.nav.schools": "المدارس",
  "academy.chrome.nav.internships": "التدريب العملي",
  "academy.chrome.nav.careerServices": "الخدمات المهنية",
  "academy.chrome.nav.companies": "للشركات",
  "academy.chrome.nav.admissions": "القبول",
  "academy.chrome.nav.apply": "التقديم",
  "academy.employment.conditional":
    "قد يُنظر في المشاركين ذوي الأداء العالي لفرص التدريب العملي والتوظيف في Aether Technologies أو إحالتهم إلى منظمات شريكة مشاركة، وذلك وفق الأداء والأهلية واحتياجات المؤسسة وتوافر الأدوار.",
  "academy.home.hero.eyebrow": "Aether Academy",
  "academy.home.hero.title": "تطوير قدرة تقنية عملية.",
  "academy.home.hero.intro":
    "تجمع Aether Academy بين التعلم المنظم والمشاريع التطبيقية والإرشاد وخبرة بيئة العمل لإعداد المتعلمين لأدوار حقيقية في التقنية.",
  "academy.home.hero.findPathCta": "اعثر على مسارك",
  "academy.home.hero.programsCta": "استكشف البرامج",
  "academy.home.value.eyebrow": "القيمة الأساسية",
  "academy.home.value.title":
    "قسم لتطوير القوى العاملة والتعليم تابع لـ Aether Technologies.",
  "academy.home.value.body":
    "صُممت الأكاديمية حول التعلم المنظم والمشاريع التطبيقية والإرشاد وخبرة بيئة العمل — وليست سوقًا للدورات أو جامعة أو برنامجًا يضمن التوظيف.",
  "academy.findYourPath.eyebrow": "اعثر على مسارك",
  "academy.findYourPath.title": "إرشاد مساري قائم على قواعد واضحة",
  "academy.findYourPath.intro":
    "أجب عن هذه الأسئلة لتحصل على توصية شفافة. تبقى الإجابات في متصفحك ولا تخزنها الأكاديمية.",
  "academy.findYourPath.disclaimer.title": "مهم",
  "academy.findYourPath.disclaimer.body":
    "هذه التوصية لأغراض إعلامية ولا تُعد قبولًا.",
  "academy.findYourPath.actions.previous": "رجوع",
  "academy.findYourPath.actions.restart": "ابدأ من جديد",
  "academy.findYourPath.actions.print": "طباعة",
  "academy.forms.application.title": "نموذج التقديم",
  "academy.forms.application.note":
    "لا تُرسل تفاصيل جواز السفر أو أرقام الهوية الوطنية أو العنوان السكني الدقيق أو المعلومات الصحية أو أي بيانات حساسة غير ضرورية.",
  "academy.forms.application.status.notConfigured":
    "تسليم الطلبات غير مُهيأ. تم التحقق من معلوماتك لكنها لم تُقبل للتخزين الدائم.",
  "academy.forms.application.actions.back": "رجوع",
  "academy.forms.application.actions.next": "متابعة",
  "academy.forms.application.actions.review": "مراجعة الإجابات",
  "academy.forms.application.actions.submit": "إرسال للتحقق",
  "academy.forms.application.actions.submitting": "جارٍ الإرسال…",
  "academy.faq.items.employment.question":
    "هل إكمال البرنامج يضمن التوظيف؟",
  "academy.faq.items.employment.answer":
    "لا. إكمال البرنامج لا يضمن التوظيف. قد يُنظر في المشاركين ذوي الأداء العالي لفرص التدريب العملي والتوظيف في Aether Technologies أو إحالتهم إلى منظمات شريكة مشاركة، وذلك وفق الأداء والأهلية واحتياجات المؤسسة وتوافر الأدوار.",
  "academy.apply.title": "تقديم طلب إلى الأكاديمية",
  "academy.apply.intro":
    "أكمل هذا النموذج متعدد الخطوات لإعداد طلب للأكاديمية. إلى أن يُهيأ نظام خلفي آمن للإنتاج، لا تُقبل الطلبات المُتحقق منها للتخزين.",
  "academy.scholarships.empty.title": "لا منح منشورة",
  "academy.scholarships.empty.body":
    "لا توجد حاليًا فرص منح مؤكدة لعرضها.",
  "academy.studentProjects.empty.title": "لا مشاريع منشورة بعد",
  "academy.studentProjects.empty.body":
    "ستظهر مشاريع الطلاب هنا عندما يكون العمل الأصيل والمعتمد جاهزًا للنشر.",
  "meta.academy.home.title": "Aether Academy",
  "meta.academy.home.description":
    "قسم لتطوير القوى العاملة والتعليم تابع لـ Aether Technologies، يجمع بين التعلم المنظم والمشاريع التطبيقية والإرشاد وخبرة بيئة العمل.",
};

const he = {
  "academy.chrome.division": "חטיבה של Aether Technologies",
  "academy.chrome.academyHome": "דף הבית של Aether Academy",
  "academy.chrome.navigationLabel": "ניווט האקדמיה",
  "academy.chrome.corporateSite": "Aether Technologies",
  "academy.chrome.openMenu": "פתיחת תפריט האקדמיה",
  "academy.chrome.closeMenu": "סגירת תפריט האקדמיה",
  "academy.chrome.footerContext":
    "Aether Academy היא חטיבת פיתוח כוח אדם וחינוך של Aether Technologies. השתמשו ב«מצאו את המסלול» להכוונה או הכינו בקשה כאשר אתם מוכנים.",
  "academy.chrome.findPathCta": "מצאו את המסלול",
  "academy.chrome.applyCta": "הגישו בקשה",
  "academy.chrome.nav.programs": "תוכניות",
  "academy.chrome.nav.learningPaths": "מסלולי למידה",
  "academy.chrome.nav.schools": "בתי ספר",
  "academy.chrome.nav.internships": "התמחויות",
  "academy.chrome.nav.careerServices": "שירותי קריירה",
  "academy.chrome.nav.companies": "לארגונים",
  "academy.chrome.nav.admissions": "קבלה",
  "academy.chrome.nav.apply": "הגשה",
  "academy.employment.conditional":
    "משתתפים בעלי ביצועים גבוהים עשויים להישקל להתמחויות ולהזדמנויות תעסוקה ב-Aether Technologies או להיות מופנים לארגונים שותפים משתתפים, בכפוף לביצועים, לזכאות, לצורכי הארגון ולזמינות תפקידים.",
  "academy.home.hero.eyebrow": "Aether Academy",
  "academy.home.hero.title": "פיתוח יכולת טכנולוגית מעשית.",
  "academy.home.hero.intro":
    "Aether Academy משלבת למידה מובנית, פרויקטים יישומיים, חונכות וניסיון בסביבת עבודה כדי להכין לומדים לתפקידים אמיתיים בטכנולוגיה.",
  "academy.home.hero.findPathCta": "מצאו את המסלול",
  "academy.home.hero.programsCta": "עיינו בתוכניות",
  "academy.home.value.eyebrow": "הצעת הערך",
  "academy.home.value.title":
    "חטיבת פיתוח כוח אדם וחינוך של Aether Technologies.",
  "academy.home.value.body":
    "האקדמיה מעוצבת סביב למידה מובנית, פרויקטים יישומיים, חונכות וניסיון תעסוקתי — ולא כשוק קורסים, אוניברסיטה או תוכנית שמבטיחה תעסוקה.",
  "academy.findYourPath.eyebrow": "מצאו את המסלול",
  "academy.findYourPath.title": "הכוונת מסלול מבוססת כללים שקופים",
  "academy.findYourPath.intro":
    "ענו על השאלות כדי לקבל המלצה שקופה. התשובות נשארות בדפדפן ואינן נשמרות על ידי האקדמיה.",
  "academy.findYourPath.disclaimer.title": "חשוב",
  "academy.findYourPath.disclaimer.body":
    "ההמלצה היא למידע בלבד ואינה מהווה קבלה.",
  "academy.findYourPath.actions.previous": "חזרה",
  "academy.findYourPath.actions.restart": "התחילו מחדש",
  "academy.findYourPath.actions.print": "הדפסה",
  "academy.forms.application.title": "טופס בקשה",
  "academy.forms.application.note":
    "אל תשלחו פרטי דרכון, מספרי זהות לאומיים, כתובת מגורים מדויקת, מידע רפואי או נתונים רגישים מיותרים.",
  "academy.forms.application.status.notConfigured":
    "מסירת הבקשות אינה מוגדרת. המידע אומת אך לא התקבל לאחסון קבוע.",
  "academy.forms.application.actions.back": "חזרה",
  "academy.forms.application.actions.next": "המשך",
  "academy.forms.application.actions.review": "סקירת תשובות",
  "academy.forms.application.actions.submit": "שליחה לאימות",
  "academy.forms.application.actions.submitting": "שולח…",
  "academy.faq.items.employment.question":
    "האם השלמת תוכנית מבטיחה תעסוקה?",
  "academy.faq.items.employment.answer":
    "לא. השלמת תוכנית אינה מבטיחה תעסוקה. משתתפים בעלי ביצועים גבוהים עשויים להישקל להתמחויות ולהזדמנויות תעסוקה ב-Aether Technologies או להיות מופנים לארגונים שותפים משתתפים, בכפוף לביצועים, לזכאות, לצורכי הארגון ולזמינות תפקידים.",
  "academy.apply.title": "הגשת בקשה לאקדמיה",
  "academy.apply.intro":
    "מלאו טופס רב-שלבי זה כדי להכין בקשה לאקדמיה. עד שיוגדר מערכת אחורית מאובטחת לייצור, בקשות שעברו אימות אינן מתקבלות לאחסון.",
  "academy.scholarships.empty.title": "אין מלגות מפורסמות",
  "academy.scholarships.empty.body":
    "אין כרגע הזדמנויות מלגה מאושרות להצגה.",
  "academy.studentProjects.empty.title": "עדיין אין פרויקטים מפורסמים",
  "academy.studentProjects.empty.body":
    "פרויקטי סטודנטים יופיעו כאן כאשר עבודה אותנטית ומאושרת תהיה מוכנה לפרסום.",
  "meta.academy.home.title": "Aether Academy",
  "meta.academy.home.description":
    "חטיבת פיתוח כוח אדם וחינוך של Aether Technologies, המשלבת למידה מובנית, פרויקטים יישומיים, חונכות וניסיון בסביבת עבודה.",
};

apply("ar", ar);
apply("he", he);
