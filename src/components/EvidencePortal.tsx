"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  FolderOpen,
  FileText,
  Eye,
  ChevronLeft,
  Info,
  LayoutGrid,
} from "lucide-react";
import { PORTAL_DOMAINS, SCHOOL_INFO } from "@/data/portalData";
import { EvidenceItem, IndicatorItem } from "@/types/portal";
import EvidenceViewerModal from "./EvidenceViewerModal";

export default function EvidencePortal() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    PORTAL_DOMAINS[0]?.id ?? ""
  );
  const [selectedIndicator, setSelectedIndicator] =
    useState<IndicatorItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const activeDomain = useMemo(
    () =>
      PORTAL_DOMAINS.find((d) => d.id === selectedDomainId) ??
      PORTAL_DOMAINS[0],
    [selectedDomainId]
  );

  const totalIndicators = useMemo(
    () => PORTAL_DOMAINS.reduce((acc, d) => acc + d.indicators.length, 0),
    []
  );

  const filteredIndicators = useMemo(() => {
    if (!activeDomain) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeDomain.indicators;
    return activeDomain.indicators.filter(
      (ind) =>
        ind.title.toLowerCase().includes(q) ||
        ind.standard.toLowerCase().includes(q) ||
        ind.code.toLowerCase().includes(q)
    );
  }, [activeDomain, searchQuery]);

  const getIndicatorItems = (ind: IndicatorItem): EvidenceItem[] => {
    if (ind.evidences.length > 0) return ind.evidences;
    return [
      {
        id: ind.folderId,
        title: `شواهد مؤشر (${ind.code})`,
        type: "folder",
        url: ind.folderUrl,
        driveId: ind.folderId,
      },
    ];
  };

  const activeItems = selectedIndicator
    ? getIndicatorItems(selectedIndicator)
    : [];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800" dir="rtl">
      {/* الشريط العلوي */}
      <header className="sticky top-0 z-30 border-b border-petrol-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SCHOOL_INFO.logoUrl}
              alt={SCHOOL_INFO.name}
              className="h-12 w-auto object-contain"
            />
            <div>
              <h1 className="text-base font-bold text-petrol-900 sm:text-lg">
                {SCHOOL_INFO.portalTitle}
              </h1>
              <p className="text-xs text-petrol-500">{SCHOOL_INFO.name}</p>
            </div>
          </div>

          <Link
            href="/about"
            className="flex items-center gap-1.5 rounded-xl border border-petrol-200 bg-white px-3 py-2 text-xs font-semibold text-petrol-800 transition hover:bg-petrol-50 sm:text-sm"
          >
            <Info className="h-4 w-4" />
            <span>عن البوابة</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {/* البطاقة الترحيبية */}
        <section className="mb-8 rounded-3xl bg-gradient-to-l from-petrol-900 via-petrol-800 to-petrol-700 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                {SCHOOL_INFO.stage}
              </span>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {SCHOOL_INFO.portalTitle}
              </h2>
              <p className="max-w-2xl text-sm text-petrol-100 sm:text-base">
                {SCHOOL_INFO.description}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2 text-xs text-petrol-100 sm:text-sm">
                <span>
                  <strong className="text-white">إعداد:</strong>{" "}
                  {SCHOOL_INFO.preparedBy}
                </span>
                <span>
                  <strong className="text-white">إشراف:</strong>{" "}
                  {SCHOOL_INFO.supervisedBy}
                </span>
                <span>
                  <strong className="text-white">وكيلة المرحلة:</strong>{" "}
                  {SCHOOL_INFO.vicePrincipal}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur">
                <p className="text-2xl font-bold">{PORTAL_DOMAINS.length}</p>
                <p className="text-xs text-petrol-100">المجالات</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur">
                <p className="text-2xl font-bold">{totalIndicators}</p>
                <p className="text-xs text-petrol-100">المؤشرات</p>
              </div>
            </div>
          </div>
        </section>

        {/* القائمة الجانبية والمحتوى */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-petrol-100 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-petrol-900">
                <LayoutGrid className="h-4 w-4 text-petrol-700" />
                <span>المجالات الرئيسية</span>
              </div>
              <nav className="space-y-1.5">
                {PORTAL_DOMAINS.map((domain) => {
                  const active = domain.id === selectedDomainId;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => {
                        setSelectedDomainId(domain.id);
                        setSelectedIndicator(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-right text-sm font-medium transition ${
                        active
                          ? "bg-petrol-700 text-white shadow-sm"
                          : "text-slate-700 hover:bg-petrol-50"
                      }`}
                    >
                      <span className="truncate">{domain.title}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-petrol-50 text-petrol-700"
                        }`}
                      >
                        {domain.indicators.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          <section className="space-y-5 lg:col-span-9">
            {/* مسار التنقل والبحث */}
            <div className="flex flex-col gap-3 rounded-2xl border border-petrol-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                <button
                  type="button"
                  onClick={() => setSelectedIndicator(null)}
                  className="hover:text-petrol-700"
                >
                  الرئيسية
                </button>
                <ChevronLeft className="h-4 w-4" />
                <span className="font-bold text-petrol-900">
                  {activeDomain.title}
                </span>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في المؤشر أو المعيار..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-9 pl-3 text-sm focus:border-petrol-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* عرض المؤشرات */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredIndicators.map((ind) => (
                <div
                  key={ind.id}
                  className="flex flex-col justify-between rounded-2xl border border-petrol-100 bg-white p-5 shadow-sm transition hover:border-petrol-300 hover:shadow-md"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-petrol-50 px-2.5 py-1 text-xs font-bold text-petrol-700">
                        {ind.standard}
                      </span>
                      <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600">
                        {ind.code}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold leading-relaxed text-petrol-900 sm:text-base">
                      {ind.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <FileText className="h-3.5 w-3.5 text-petrol-500" />
                      {ind.evidences.length > 0
                        ? `${ind.evidences.length} شاهد`
                        : "مجلد الشواهد"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedIndicator(ind);
                        setViewerIndex(0);
                      }}
                      className="flex items-center gap-1.5 rounded-xl bg-petrol-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-petrol-800 sm:text-sm"
                    >
                      <Eye className="h-4 w-4" />
                      <span>عرض الشواهد</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {selectedIndicator && viewerIndex !== null && activeItems.length > 0 && (
        <EvidenceViewerModal
          indicator={selectedIndicator}
          items={activeItems}
          currentIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onChangeIndex={(newIdx) => setViewerIndex(newIdx)}
        />
      )}
    </div>
  );
}
