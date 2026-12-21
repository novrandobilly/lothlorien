"use client";

import { useMemo, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { analyzePurchases } from "@/components/retention/lost-value";
import type { Locale } from "@/lib/i18n";
import { sampleSalesCsv } from "@/components/retention/sample-sales";
import { lostCustomerCheckCopy, SAMPLE_FILE_NAME } from "../constants";
import { guessColumns, readTable, toPurchases, type ColumnChoice, type ColumnId, type SheetTable } from "../read-file";
import { CheckResult } from "./CheckResult";
import { ColumnTable } from "./ColumnTable";
import { FileDrop } from "./FileDrop";
import { NeedsList } from "./NeedsList";

interface LostCustomerCheckProps {
  locale: Locale;
}

interface LoadedFile {
  name: string;
  table: SheetTable;
  columns: ColumnChoice;
}

const COLUMNS: ColumnId[] = ["customer", "date", "amount"];

export function LostCustomerCheck({ locale }: LostCustomerCheckProps) {
  const copy = lostCustomerCheckCopy[locale];
  const [file, setFile] = useState<LoadedFile | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");

  const missing = file ? COLUMNS.filter((column) => file.columns[column] === -1) : [];

  const result = useMemo(() => {
    if (!file || COLUMNS.some((column) => file.columns[column] === -1)) return null;
    const { purchases } = toPurchases(file.table, file.columns);
    return { used: purchases.length, insight: purchases.length ? analyzePurchases(purchases) : null };
  }, [file]);

  async function handleFile(chosen: File) {
    setIsReading(true);
    setHasError(false);
    try {
      const table = await readTable(chosen);
      setFile({ name: chosen.name, table, columns: guessColumns(table) });
    } catch {
      setFile(null);
      setHasError(true);
    } finally {
      setIsReading(false);
    }
  }

  function reset() {
    setFile(null);
    setHasError(false);
  }

  function downloadSample() {
    const url = URL.createObjectURL(new Blob([sampleSalesCsv(locale)], { type: "text/csv" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: SAMPLE_FILE_NAME[locale] });
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!file) {
    return (
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <FileDrop
            label={copy.choose}
            hint={copy.chooseHint}
            isReading={isReading}
            readingLabel={copy.reading}
            onFile={handleFile}
          />
          {hasError && (
            <p role="alert" className="mt-3 font-semibold text-[#b91c1c]">
              {copy.unreadable}
            </p>
          )}
          <button
            type="button"
            onClick={downloadSample}
            className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 underline decoration-1 underline-offset-[6px] hover:decoration-2"
          >
            <Download aria-hidden="true" className="size-4" />
            {copy.sample}
          </button>
        </div>
        <NeedsList copy={copy} />
      </div>
    );
  }

  const asOf = result?.insight?.asOf.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-(--line) pb-3">
        <p className="min-w-0">
          <span className="font-semibold break-all">{file.name}</span>
          {result?.insight && asOf && (
            <span className="text-(--soft)">
              {" · "}
              {copy.usedRows(count.format(result.used), count.format(file.table.rows.length), asOf)}
            </span>
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border border-(--line) px-4 font-semibold hover:bg-(--hover)"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
          {copy.reset}
        </button>
      </div>

      <div className="mt-6">
        {missing.length > 0 ? (
          <div role="alert" className="rounded-sm border border-(--line) p-5">
            <p className="font-semibold">
              {copy.missing(missing.map((column) => copy.needs[column].label.toLowerCase()).join(", "))}
            </p>
            <p className="mt-1 text-(--soft)">
              {missing.includes("customer") ? copy.missingCustomer : copy.missingHint}
            </p>
          </div>
        ) : result?.insight ? (
          <CheckResult insight={result.insight} copy={copy} locale={locale} />
        ) : (
          <p role="alert" className="rounded-sm border border-(--line) p-5 font-semibold">
            {copy.noRows}
          </p>
        )}
      </div>

      <div className="mt-10">
        <ColumnTable copy={copy} table={file.table} columns={file.columns} />
        <p className="mt-3 text-(--soft)">{copy.privacy}</p>
      </div>
    </div>
  );
}
