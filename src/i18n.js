/** @param {string} s @param {number} index */
function translate(s, index) {
  const parts = (Object.hasOwn(labels, s) ? labels[s] : s).split("|");
  return parts[index] || parts[0];
}
export { translate };
const labels = {
  "Follow-up": "متابعة|Follow-up|Suivi",
  Report: "تقرير|Report|Rapport",
  "SEO audit": "تدقيق SEO|SEO audit|Audit SEO",
  "Review clicks": "مراجعة النقرات|Review clicks|Vérifier les clics",
  "Check conversions":
    "مراجعة التحويلات|Check conversions|Vérifier les conversions",
  "Inspect search terms":
    "تحليل عبارات البحث|Inspect search terms|Analyser les recherches",
  "Review feedback": "مراجعة الآراء|Review feedback|Lire les avis",
  "Compare channels": "مقارنة القنوات|Compare channels|Comparer les canaux",
  "Monthly report": "تقرير شهري|Monthly report|Rapport mensuel",
  "Verify program terms":
    "تحقق من شروط البرنامج|Verify program terms|Vérifier les conditions",
  "Check audience questions":
    "راجع أسئلة الجمهور|Check audience questions|Lire les questions du public",
  "Collect a real example":
    "اجمع مثالا حقيقيا|Collect a real example|Recueillir un exemple réel",
  "Write a comparison": "اكتب مقارنة|Write a comparison|Rédiger un comparatif",
  "Publish after review":
    "انشر بعد المراجعة|Publish after review|Publier après vérification",
  "Answer an open question":
    "أجب عن سؤال مفتوح|Answer an open question|Répondre à une question",
  "Review results": "راجع النتائج|Review results|Analyser les résultats",
  "Title 20–65": "العنوان 20–65|Title 20–65|Titre 20–65",
  "Meta 70–160": "الوصف 70–160|Meta 70–160|Description 70–160",
  Source: "المصدر|Source|Source",
  Canonical: "الرابط الأساسي|Canonical|URL canonique",
  "Affiliate URL": "رابط العمولة|Affiliate URL|Lien affilié",
  Body: "المحتوى|Body|Contenu",
  "WebM unavailable": "صيغة WebM غير متاحة|WebM unavailable|WebM indisponible",
  "Partial list": "قائمة جزئية|Partial list|Liste partielle",
  "Account rewards": "مكافآت الحساب|Account rewards|Récompenses du compte",
  English: "الإنجليزية|English|Anglais",
  expense: "المصاريف|Expenses|Dépenses",
  "Invalid CSV": "ملف CSV غير صالح|Invalid CSV|CSV invalide",
  "Invalid backup": "نسخة غير صالحة|Invalid backup|Sauvegarde invalide",
  "Invalid feed": "ملف غير صالح|Invalid feed|Flux invalide",
  "Category required": "حدّد النوع|Category required|Catégorie obligatoire",
  "Map day + metrics. Use distinct columns.":
    "اختر أعمدة مختلفة للتاريخ والأرقام|Map date and metrics to distinct columns|Choisissez des colonnes distinctes pour date et mesures",
  "Affiliate disclosure required":
    "إفصاح العمولة إلزامي|Affiliate disclosure required|Mention de commission obligatoire",
  "No eligible drafts":
    "لا توجد مسودات مؤهلة|No eligible drafts|Aucun brouillon admissible",
  "Published URL required":
    "رابط النشر مطلوب|Published URL required|URL publiée requise",
  "Ask HN unavailable • RSS / JSON":
    "البحث غير متاح، جرّب RSS|Search unavailable, try RSS|Recherche indisponible, essayez RSS",
  day: "التاريخ|Date|Date",
  channel: "القناة|Channel|Canal",
  currency: "العملة|Currency|Devise",
  clicks: "النقرات|Clicks|Clics",
  sales: "المبيعات|Sales|Ventes",
  pending: "معلقة|Pending|En attente",
  approved: "معتمدة|Approved|Approuvées",
  paid: "مدفوعة|Paid|Versées",
  Title: "العنوان|Title|Titre",
  Article: "المقال|Article|Article",
  "Meta description": "وصف الصفحة|Meta description|Description",
  Sync: "مزامنة|Sync|Synchroniser",
  "Send report": "إرسال التقرير|Send report|Envoyer le rapport",
  "Sales advice": "نصيحة بيع|Sales advice|Conseil commercial",
  "Personal reply": "رد خاص|Personal reply|Réponse",
  "Offer analysis": "تحليل العرض|Offer analysis|Analyse",
  "Handle objection": "معالجة اعتراض|Handle objection|Traiter une objection",
  "Blog draft": "مقال|Blog draft|Article",
  "Competitors and pain points":
    "المنافسون والاحتياجات|Competitors and pain points|Concurrence et besoins",
  Comparison: "مقارنة|Comparison|Comparaison",
  Alternatives: "بدائل|Alternatives|Alternatives",
};
