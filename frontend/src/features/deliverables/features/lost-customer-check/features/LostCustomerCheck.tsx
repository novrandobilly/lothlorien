"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { analyzePurchases } from "@/components/retention/lost-value";
import { AUDIT_LABEL } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";
import { STARTING_SHARE } from "../../../components/return-share";
import { lostCustomerCheckCopy, SAMPLE_CSV, SAMPLE_FILE_NAME } from "../constants";
import { guessColumns, readTable, toPurchases, type ColumnChoice, type SheetTable } from "../read-file";
import { CheckResult } from "./CheckResult";
import { ColumnPicker } from "./ColumnPicker";
import { FileDrop } from "./FileDrop";

interface LostCustomerCheckProps {
  locale: Locale;
}

interface LoadedFile {
  name: string;
  table: SheetTable;
}

export function LostCustomerCheck({ locale }: LostCustomerCheckProps) {
  const copy = lostCustomerCheckCopy[locale];
  const [file, setFile] = useState<LoadedFile | null>(null);
  const [columns, setColumns] = useState<ColumnChoice>({ customer: -1, date: -1, amount: -1 });
  const [share, setShare] = useState(STARTING_SHARE);
  const [isReading, setIsReading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");

  const result = useMemo(() => {
    if (!file || Object.values(columns).some((index) => index === -1)) return null;
    const { purchases, skipped } = toPurchases(file.table, columns);
    return { purchases, skipped, insight: purchases.length ? analyzePurchases(purchases) : null };
  }, [file, columns]);

  async function handleFile(chosen: File) {
    setIsReading(true);
    setHasError(false);
    try {
      const table = await readTable(chosen);
      setFile({ name: chosen.name, table });
      setColumns(guessColumns(table.headers));
    } catch {
      setFile(null);
      setHasError(true);
    } finally {
      setIsReading(false);
    }
  }

  function downloadSample() {
    const url = URL.createObjectURL(new Blob([SAMPLE_CSV[locale]], { type: "text/csv" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: SAMPLE_FILE_NAME[locale] });
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="max-w-3xl">
        <FileDrop
          label={file ? copy.another : copy.choose}
          hint={file ? file.name : copy.chooseHint}
          isReading={isReading}
          readingLabel={copy.reading}
          onFile={handleFile}
        />
        <button
          type="button"
          onClick={downloadSample}
          className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 px-1 underline decoration-1 underline-offset-[6px] hover:decoration-2"
        >
          <Download aria-hidden="true" className="size-4" />
          {copy.sample}
        </button>
        {hasError && (
          <p role="alert" className="mt-4 text-lg">
            {copy.unreadable}
          </p>
        )}
      </div>

      {file && (
        <div className="mt-12 max-w-3xl">
          <ColumnPicker
            title={copy.columnsTitle}
            labels={copy.columns}
            placeholder={copy.pickColumn}
            headers={file.table.headers}
            value={columns}
            onChange={setColumns}
          />
          <p className="mt-4 text-(--soft)">
            {!result
              ? copy.needColumns
              : !result.insight
                ? copy.noRows
                : `${copy.usedRows(
                    count.format(result.purchases.length),
                    count.format(file.table.rows.length),
                    file.name,
                  )} ${copy.asOf(
                    result.insight.asOf.toLocaleDateString(locale === "id" ? "id-ID" : "en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }),
                  )}`}
          </p>
        </div>
      )}

      {result?.insight && (
        <div className="mt-16 lg:mt-20">
          <CheckResult
            insight={result.insight}
            share={share}
            onShareChange={setShare}
            copy={copy}
            locale={locale}
            ctaLabel={AUDIT_LABEL[locale]}
          />
        </div>
      )}
    </div>
  );
}
