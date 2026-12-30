/** @param {string} s @param {number} index */
function translate(s, index) {
  const parts = (Object.hasOwn(labels, s) ? labels[s] : s).split("|");
  return parts[index] || parts[0];
}
export { translate };
const labels = {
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
