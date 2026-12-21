import { formatRupiah } from "@/components/retention/lost-value";
import type { SampleSale } from "@/components/retention/sample-sales";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { DemoCycleCopy } from "../constants";

interface SalesPreviewProps {
  sales: SampleSale[];
  copy: DemoCycleCopy["sales"];
  locale: Locale;
}

const PREVIEW_ROWS = 6;

/** The newest few rows of the sample file, so the owner recognises their own kind of record. */
export function SalesPreview({ sales, copy, locale }: SalesPreviewProps) {
  const dates = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const rows = sales.slice(-PREVIEW_ROWS).reverse();
  const cell = "px-3 py-2.5 sm:px-4";

  return (
    <>
      <div className="overflow-x-auto rounded-sm border border-(--line)">
        <table className="w-full text-left">
          <thead className="bg-(--hover) text-(--soft)">
            <tr>
              <th scope="col" className={cn(cell, "font-normal")}>{copy.head.date}</th>
              <th scope="col" className={cn(cell, "font-normal")}>{copy.head.customer}</th>
              <th scope="col" className={cn(cell, "hidden font-normal sm:table-cell")}>{copy.head.product}</th>
              <th scope="col" className={cn(cell, "text-right font-normal")}>{copy.head.total}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((sale, index) => (
              <tr key={index} className="border-t border-(--line)">
                <td className={cn(cell, "whitespace-nowrap")}>{dates.format(sale.date)}</td>
                <td className={cell}>{sale.customer}</td>
                <td className={cn(cell, "hidden sm:table-cell")}>{sale.product}</td>
                <td className={cn(cell, "text-right rupiah")}>{formatRupiah(sale.amount, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-(--soft)">{copy.moreRows(count.format(sales.length - rows.length))}</p>
    </>
  );
}
