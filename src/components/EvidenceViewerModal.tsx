"use client";

import React, { useEffect, useCallback } from "react";
import { X, ChevronRight, ChevronLeft, FileText, FolderOpen } from "lucide-react";
import { EvidenceItem, IndicatorItem } from "@/types/portal";

interface EvidenceViewerModalProps {
  indicator: IndicatorItem;
  items: EvidenceItem[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export default function EvidenceViewerModal({
  indicator,
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: EvidenceViewerModalProps) {
  const total = items.length;
  const current = items[currentIndex];
  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= total - 1;

  const goPrev = useCallback(() => {
    if (!isFirst) onChangeIndex(currentIndex - 1);
  }, [currentIndex, isFirst, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!isLast) onChangeIndex(currentIndex + 1);
  }, [currentIndex, isLast, onChangeIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  if (!current) return null;

  const isFolder = current.type === "folder";
  const isImage = current.type === "image";

  const previewUrl = isFolder
    ? `https://drive.google.com/embeddedfolderview?id=${current.driveId}#grid`
    : `https://drive.google.com/file/d/${current.driveId}/preview`;

  const directImageUrl = `https://lh3.googleusercontent.com/d/${current.driveId}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-petrol-900/75 p-2 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      dir="rtl"
    >
      <div className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-petrol-100 bg-white shadow-2xl">
        {/* رأس العارض */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-petrol-100 bg-petrol-50 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol-700 text-white">
              {isFolder ? (
                <FolderOpen className="h-5 w-5" />
              ) : (
                <FileText className="h-5 w-5" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-petrol-900 sm:text-base">
                {current.title}
              </p>
              <p className="truncate text-xs text-petrol-500">
                المؤشر ({indicator.code}): {indicator.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {total > 1 && (
              <span className="rounded-full border border-petrol-200 bg-white px-3 py-1 text-xs font-semibold text-petrol-700">
                الشاهد {currentIndex + 1} من {total}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-petrol-200 bg-white text-petrol-800 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              aria-label="إغلاق المعاينة"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* منطقة المعاينة المدمجة */}
        <div className="flex-1 overflow-auto bg-slate-100 p-2 sm:p-4">
          {isImage ? (
            <div className="flex h-full w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={directImageUrl}
                alt={current.title}
                className="max-h-full max-w-full rounded-xl bg-white object-contain shadow-md"
              />
            </div>
          ) : (
            <iframe
              key={current.driveId}
              src={previewUrl}
              title={current.title}
              allow="autoplay; fullscreen"
              className="h-full w-full rounded-xl border border-slate-200 bg-white shadow-sm"
            />
          )}
        </div>

        {/* شريط التنقل السفلي */}
        <div className="flex items-center justify-between gap-3 border-t border-petrol-100 bg-white px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={goPrev}
            disabled={isFirst}
            className="flex items-center gap-2 rounded-xl border border-petrol-200 bg-white px-4 py-2 text-sm font-semibold text-petrol-800 transition hover:bg-petrol-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
            <span>السابق</span>
          </button>

          <p className="hidden text-xs text-slate-500 sm:block">
            {total <= 1
              ? "استعراض مجلد الشواهد داخل المنصة"
              : isLast
              ? "وصلت إلى آخر شاهد في هذا المؤشر"
              : "يمكنك استخدام أسهم لوحة المفاتيح للتنقل بين شواهد هذا المؤشر"}
          </p>

          <button
            type="button"
            onClick={goNext}
            disabled={isLast}
            className="flex items-center gap-2 rounded-xl bg-petrol-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-petrol-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>التالي</span>
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
