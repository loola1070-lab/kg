import { DomainItem } from "@/types/portal";

export const SCHOOL_INFO = {
  name: "مدارس دار الفرسان الأهلية",
  portalTitle: "بوابة الشواهد الرقمية",
  description: "بوابة توثيق وعرض شواهد التقويم المدرسي – مرحلة رياض الأطفال",
  stage: "رياض أطفال",
  logoUrl: "https://files.catbox.moe/qtisa7.png",
  preparedBy: "ليلى الغامدي",
  supervisedBy: "أ. ملاك سعد المطيري",
  vicePrincipal: "هند الغانمي",
};

/**
 * دالة مساعدة لاستخراج معرّف Google Drive تلقائياً من أي رابط ملف أو مجلد
 */
export function extractDriveId(url: string): string {
  const folderMatch = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1];
  const fileMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const idParamMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch) return idParamMatch[1];
  return url;
}

export const PORTAL_DOMAINS: DomainItem[] = [
  {
    id: "school-management",
    number: "1",
    title: "1 - الإدارة المدرسية",
    indicators: [
      {
        id: "ind-1",
        code: "2-1-1-1",
        standard: "التخطيط",
        title: "تضع المدرسة خطة تشغيلية شاملة وفق أهداف تطويرية محددة.",
        folderId: "1esnQcSmPGsBMRm7wJ3oBApcHONhsuN46",
        folderUrl: "https://drive.google.com/drive/folders/1esnQcSmPGsBMRm7wJ3oBApcHONhsuN46?usp=drive_link",
        evidences: [],
      },
      {
        id: "ind-2",
        code: "2-1-1-1",
        standard: "التخطيط",
        title: "تتابع المدرسة تنفيذ خطتها التشغيلية وتطورها بما يضمن تحقيق أهدافه",
        folderId: "1YFS6OjWX0YfgsTXOqsGjAJJaeAJ4inZd",
        folderUrl: "https://drive.google.com/drive/folders/1YFS6OjWX0YfgsTXOqsGjAJJaeAJ4inZd?usp=drive_link",
        evidences: [],
      },
      {
        id: "ind-3",
        code: "1-1-2-1",
        standard: "قيادة العملية التعليمية",
        title: "تعزز المدرسة القيم الإسلامية والهوية الوطنية.",
        folderId: "1JtShauUkPTNTZRABjUgR4iXDjnH1ZYKV",
        folderUrl: "https://drive.google.com/drive/folders/1JtShauUkPTNTZRABjUgR4iXDjnH1ZYKV?usp=drive_link",
        evidences: [],
      },
      {
        id: "ind-4",
        code: "2-1-2-1",
        standard: "قيادة العملية التعليمية",
        title: "تطبق المدرسة قيم مهنة التعليم وأخلاقياتها، وتتابع الالتزام بها.",
        folderId: "1pWw4RlWJKO7fPSQxB9kcZRaufjq_gUsu",
        folderUrl: "https://drive.google.com/drive/folders/1pWw4RlWJKO7fPSQxB9kcZRaufjq_gUsu?usp=drive_link",
        evidences: [],
      },
      {
        id: "ind-5",
        code: "3-1-2-1",
        standard: "قيادة العملية التعليمية",
        title: "تطبق المدرسة إجراءات محددة لدعم الانضباط المدرسي، وتتابع الالتزام بها.",
        folderId: "1HunB-cw6jkGZxUO8b_JjiSThi68tKrJ1",
        folderUrl: "https://drive.google.com/drive/folders/1HunB-cw6jkGZxUO8b_JjiSThi68tKrJ1?usp=drive_link",
        evidences: [],
      },
    ],
  },
];
