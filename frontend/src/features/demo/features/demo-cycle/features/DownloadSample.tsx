"use client";

import { Download } from "lucide-react";
import { sampleSalesCsv } from "@/components/retention/sample-sales";
import type { Locale, Localized } from "@/lib/i18n";

interface DownloadSampleProps {
  label: string;
  locale: Locale;
}

const FILE_NAME: Localized = { en: "sample-sales.csv", id: "contoh-penjualan.csv" };

/** Saves the same sample file the demo shows, so the owner can try it in the calculator. */
export function DownloadSample({ label, locale }: DownloadSampleProps) {
  function download() {
    const url = URL.createObjectURL(new Blob([sampleSalesCsv(locale)], { type: "text/csv" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: FILE_NAME[locale] });
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={download}
      className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-(--line) px-4 font-semibold hover:bg-(--hover)"
    >
      <Download aria-hidden="true" className="size-4" strokeWidth={2} />
      {label}
    </button>
  );
}
