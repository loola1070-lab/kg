import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/portalData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10" dir="rtl">
      <div className="mx-auto max-w-3xl rounded-3xl border border-petrol-100 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SCHOOL_INFO.logoUrl}
            alt={SCHOOL_INFO.name}
            className="h-16 w-auto object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold text-petrol-900">
              {SCHOOL_INFO.portalTitle}
            </h1>
            <p className="text-sm text-petrol-600">{SCHOOL_INFO.name}</p>
          </div>
        </div>

        <p className="mb-6 text-sm leading-loose text-slate-700">
          {SCHOOL_INFO.description}. تتيح هذه البوابة لمديرة المدرسة والمشرفات
          والمقيمين استعراض الشواهد الرقمية مباشرة داخل نافذة عرض مدمجة دون
          مغادرة المنصة، مع إمكانية التنقل المتسلسل بين شواهد المؤشر الواحد بسهولة.
        </p>

        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl bg-petrol-50 p-5 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs text-petrol-500">إعداد وتنظيم</p>
            <p className="font-bold text-petrol-900">{SCHOOL_INFO.preparedBy}</p>
          </div>
          <div>
            <p className="text-xs text-petrol-500">إشراف مديرة المدرسة</p>
            <p className="font-bold text-petrol-900">{SCHOOL_INFO.supervisedBy}</p>
          </div>
          <div>
            <p className="text-xs text-petrol-500">وكيلة المرحلة</p>
            <p className="font-bold text-petrol-900">{SCHOOL_INFO.vicePrincipal}</p>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-petrol-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-petrol-800"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة إلى البوابة</span>
        </Link>
      </div>
    </main>
  );
}
