export interface EvidenceItem {
  id: string;
  title: string;
  type: "pdf" | "image" | "word" | "powerpoint" | "folder";
  url: string;
  driveId: string;
}

export interface IndicatorItem {
  id: string;
  code: string;
  standard: string;
  title: string;
  folderId: string;
  folderUrl: string;
  /** ضع هنا روابط الملفات الفردية داخل المؤشر ليعمل التنقل (السابق / التالي) بينها بدقة */
  evidences: EvidenceItem[];
}

export interface DomainItem {
  id: string;
  number: string;
  title: string;
  indicators: IndicatorItem[];
}
