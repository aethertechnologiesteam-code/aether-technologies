/**
 * Translates remaining identical-to-en Academy keys for ar and he.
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
  for (const [key, value] of Object.entries(pairs)) set(data, key, value);
  fs.writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`${locale}: ${Object.keys(pairs).length} keys`);
}

const ar = {
  "meta.academy.programDetail.title": "تفاصيل البرنامج",
  "meta.academy.programDetail.description":
    "تفاصيل عائلات برامج Aether Academy وحالات التوفر الحالية.",
  "meta.academy.schoolDetail.title": "تفاصيل المدرسة",
  "meta.academy.schoolDetail.description":
    "تفاصيل مدارس Aether Academy والتخصصات المرتبطة بها.",
  "academy.shared.disciplineSeparator": " · ",
  "academy.schools.disciplineSeparator": " · ",
  "academy.home.admissions.items.assess.body":
    "استخدم «اعثر على مسارك» للحصول على إرشاد معلوماتي.",
  "academy.programDetail.items.schoolPathways.summary":
    "مسارات مدرسية منظمة لطلاب المرحلة الثانوية.",
  "academy.programDetail.items.schoolPathways.description":
    "عائلة برامج مخططة للتعلم المبكر عبر تخصصات تقنية مختارة، دون دفعات أو مواعيد منشورة حاليًا.",
  "academy.programDetail.items.graduateLaunch.summary":
    "مسار إطلاق للخريجين الجدد ومن يغيّرون مسارهم المهني.",
  "academy.programDetail.items.graduateLaunch.description":
    "عائلة برامج مخططة لبناء أسس تطبيقية والاستعداد لخبرة عمل خاضعة للإشراف عند التوفر.",
  "academy.programDetail.items.universityBridge.summary":
    "جسر تطبيقي لطلاب الجامعات وخريجيها.",
  "academy.programDetail.items.universityBridge.description":
    "عائلة برامج مخططة لتعزيز الخبرة التطبيقية وإعداد الملف المهني دون وعود بالتوظيف.",
  "academy.programDetail.items.internship.summary":
    "خبرة عمل خاضعة للإشراف للمتعلمين المستعدين.",
  "academy.programDetail.items.internship.description":
    "برنامج تدريب عملي مخطط يعتمد على الجاهزية والأهلية وتوافر الأدوار، وليس عرضًا مضمونًا.",
  "academy.programDetail.items.employeeDevelopment.summary":
    "تطوير داخلي لموظفي Aether.",
  "academy.programDetail.items.employeeDevelopment.description":
    "عرض عام عالي المستوى لمواضيع تطوير الموظفين دون نشر مواد داخلية سرية.",
  "academy.programDetail.items.professionalEnterprise.summary":
    "تدريب مهني ومؤسسي للأفراد والمنظمات.",
  "academy.programDetail.items.professionalEnterprise.description":
    "عائلة برامج مخططة للارتقاء بالمهارات والتخصص والتدريب المؤسسي عند تأكيد العروض.",
  "academy.schools.items.softwareEngineering.description":
    "تنظم هذه المدرسة تخصصات هندسة البرمجيات ومسارات التعلم الممكنة.",
  "academy.schools.items.artificialIntelligence.description":
    "تنظم هذه المدرسة تخصصات الذكاء الاصطناعي التطبيقي وممارسات التقييم المسؤولة.",
  "academy.schools.items.cybersecurity.description":
    "تنظم هذه المدرسة تخصصات الأمن السيبراني وممارسات الوعي الأمني.",
  "academy.schools.items.cloudInfrastructure.description":
    "تنظم هذه المدرسة تخصصات الحوسبة السحابية والبنية التحتية والتشغيل.",
  "academy.schools.items.data.description":
    "تنظم هذه المدرسة تخصصات البيانات والتحليلات وجودة البيانات.",
  "academy.schools.items.productDesign.description":
    "تنظم هذه المدرسة تخصصات المنتج والتصميم وإمكانية الوصول.",
  "academy.schools.items.businessTechnology.description":
    "تنظم هذه المدرسة تخصصات الأعمال والتقنية وتحليل العمليات.",
  "academy.schools.items.researchAdvancedTechnology.description":
    "تنظم هذه المدرسة تخصصات البحث والتقنية المتقدمة والتجريب الهندسي.",
  "academy.findYourPath.progress": "الخطوة {current} من {total}",
  "academy.forms.application.progress.step": "الخطوة {current} من {total}",
  "academy.forms.application.fields.areasOfInterestHint":
    "اختر مدرسة واحدة أو أكثر.",
  "academy.forms.application.fields.portfolioPlaceholder": "https://",
  "academy.forms.application.status.serverValidation":
    "تعذّر التحقق من بعض الحقول. يُرجى المراجعة والمحاولة مرة أخرى.",
  "academy.faq.items.admissions.question": "كيف تعمل عملية القبول؟",
  "academy.faq.items.assessments.question": "كيف يُقيَّم المتعلمون؟",
  "academy.faq.items.internships.question": "هل التدريب العملي مضمون؟",
  "academy.faq.items.scholarships.question": "هل تتوفر منح؟",
  "academy.studentProjects.card.attribution": "الفريق: {team}",
};

const he = {
  "meta.academy.programDetail.title": "פרטי התוכנית",
  "meta.academy.programDetail.description":
    "פרטי משפחות התוכניות של Aether Academy ומצבי הזמינות הנוכחיים.",
  "meta.academy.schoolDetail.title": "פרטי בית הספר",
  "meta.academy.schoolDetail.description":
    "פרטי בתי הספר של Aether Academy והדיסציפלינות הקשורות.",
  "academy.shared.disciplineSeparator": " · ",
  "academy.schools.disciplineSeparator": " · ",
  "academy.home.admissions.items.assess.body":
    "השתמשו ב«מצאו את המסלול» להכוונה מידעית.",
  "academy.programDetail.items.schoolPathways.summary":
    "מסלולים מובנים לתלמידי תיכון.",
  "academy.programDetail.items.schoolPathways.description":
    "משפחת תוכניות מתוכננת ללמידה מוקדמת בדיסציפלינות טכנולוגיות נבחרות, ללא מחזורים או תאריכים מפורסמים כרגע.",
  "academy.programDetail.items.graduateLaunch.summary":
    "מסלול השקה לבוגרים חדשים ולמחליפי קריירה.",
  "academy.programDetail.items.graduateLaunch.description":
    "משפחת תוכניות מתוכננת לבניית יסודות יישומיים ולהכנה לניסיון עבודה מפוקח כאשר יהיה זמין.",
  "academy.programDetail.items.universityBridge.summary":
    "גשר יישומי לסטודנטים ולבוגרי אוניברסיטה.",
  "academy.programDetail.items.universityBridge.description":
    "משפחת תוכניות מתוכננת לחיזוק ניסיון יישומי ולהכנת תיק עבודות, ללא הבטחות תעסוקה.",
  "academy.programDetail.items.internship.summary":
    "ניסיון עבודה מפוקח ללומדים מוכנים.",
  "academy.programDetail.items.internship.description":
    "תוכנית התמחות מתוכננת התלויה במוכנות, בזכאות ובזמינות תפקידים — ואינה הצעה מובטחת.",
  "academy.programDetail.items.employeeDevelopment.summary":
    "פיתוח פנימי לעובדי Aether.",
  "academy.programDetail.items.employeeDevelopment.description":
    "סקירה ציבורית ברמה גבוהה של נושאי פיתוח עובדים, ללא פרסום חומרים פנימיים סודיים.",
  "academy.programDetail.items.professionalEnterprise.summary":
    "הכשרה מקצועית וארגונית ליחידים ולארגונים.",
  "academy.programDetail.items.professionalEnterprise.description":
    "משפחת תוכניות מתוכננת לשדרוג מיומנויות, התמחות והכשרה ארגונית כאשר ההצעות מאושרות.",
  "academy.schools.items.softwareEngineering.description":
    "בית ספר זה מארגן דיסציפלינות הנדסת תוכנה ומסלולי למידה אפשריים.",
  "academy.schools.items.artificialIntelligence.description":
    "בית ספר זה מארגן דיסציפלינות בינה מלאכותית יישומית ושיטות הערכה אחראיות.",
  "academy.schools.items.cybersecurity.description":
    "בית ספר זה מארגן דיסציפלינות אבטחת מידע ושיטות מודעות לאבטחה.",
  "academy.schools.items.cloudInfrastructure.description":
    "בית ספר זה מארגן דיסציפלינות ענן, תשתית ותפעול.",
  "academy.schools.items.data.description":
    "בית ספר זה מארגן דיסציפלינות נתונים, אנליטיקה ואיכות נתונים.",
  "academy.schools.items.productDesign.description":
    "בית ספר זה מארגן דיסציפלינות מוצר, עיצוב ונגישות.",
  "academy.schools.items.businessTechnology.description":
    "בית ספר זה מארגן דיסציפלינות עסקים, טכנולוגיה וניתוח תהליכים.",
  "academy.schools.items.researchAdvancedTechnology.description":
    "בית ספר זה מארגן דיסציפלינות מחקר, טכנולוגיה מתקדמת וניסוי הנדסי.",
  "academy.findYourPath.progress": "שלב {current} מתוך {total}",
  "academy.forms.application.progress.step": "שלב {current} מתוך {total}",
  "academy.forms.application.fields.areasOfInterestHint":
    "בחרו בית ספר אחד או יותר.",
  "academy.forms.application.fields.portfolioPlaceholder": "https://",
  "academy.forms.application.status.serverValidation":
    "לא ניתן היה לאמת חלק מהשדות. אנא בדקו ונסו שוב.",
  "academy.faq.items.admissions.question": "כיצד עובד תהליך הקבלה?",
  "academy.faq.items.assessments.question": "כיצד מוערכים הלומדים?",
  "academy.faq.items.internships.question": "האם התמחויות מובטחות?",
  "academy.faq.items.scholarships.question": "האם קיימות מלגות?",
  "academy.studentProjects.card.attribution": "צוות: {team}",
};

apply("ar", ar);
apply("he", he);
