import { formatRupiah, type FileInsight } from "@/components/retention/lost-value";
import { ActionButton } from "@/components/ui/ActionButton";
import { AUDIT_LABEL, AUDIT_NOTE, whatsappUrl } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { LostCustomerCheckCopy } from "../constants";

interface CheckResultProps {
  insight: FileInsight;
  copy: LostCustomerCheckCopy;
  locale: Locale;
}

const MAX_ROWS = 100;

/** One short summary, then the list the owner acts on: who to greet again, biggest value first. */
export function CheckResult({ insight, copy, locale }: CheckResultProps) {
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const toGreet = insight.customers
    .filter((customer) => customer.status !== "active")
    .sort((a, b) => b.yearlyValue - a.yearlyValue);
  const lost = formatRupiah(insight.totalLost, locale);

  if (!toGreet.length) {
    return <p className="rounded-sm border border-(--line) p-5 text-lg font-semibold">{copy.allActive}</p>;
  }

  const cell = "px-3 py-3 sm:px-4";

  return (
    <div>
      <div aria-live="polite" className="max-w-3xl">
        <p className="text-xl leading-snug font-semibold">{copy.summary(toGreet.length, count.format(toGreet.length))}</p>
        <p className="mt-1 text-lg leading-snug">
          {copy.potential(formatRupiah(insight.yearlyIfBack, locale))} {copy.lostSoFar(lost)}
        </p>
      </div>

      <div className="mt-6 overflow-x-auto rounded-sm border border-(--line)">
        <table className="w-full text-left">
          <caption className="sr-only">{copy.tableTitle}</caption>
          <thead className="bg-(--hover) text-(--soft)">
            <tr>
              <th scope="col" className={cn(cell, "font-normal")}>{copy.tableHead.customer}</th>
              <th scope="col" className={cn(cell, "hidden font-normal sm:table-cell")}>{copy.tableHead.status}</th>
              <th scope="col" className={cn(cell, "font-normal")}>{copy.tableHead.lastBought}</th>
              <th scope="col" className={cn(cell, "hidden font-normal sm:table-cell")}>{copy.tableHead.rhythm}</th>
              <th scope="col" className={cn(cell, "text-right font-normal")}>{copy.tableHead.potential}</th>
            </tr>
          </thead>
          <tbody>
            {toGreet.slice(0, MAX_ROWS).map((customer, index) => (
              <tr key={`${customer.name}-${index}`} className="border-t border-(--line)">
                <th scope="row" className={cn(cell, "font-semibold")}>{customer.name}</th>
                <td className={cn(cell, "hidden sm:table-cell")}>{copy.statuses[customer.status]}</td>
                <td className={cell}>{copy.daysAgo(count.format(customer.daysSinceLast))}</td>
                <td className={cn(cell, "hidden sm:table-cell")}>
                  {copy.everyDays(count.format(Math.round(customer.rhythmDays)))}
                </td>
                <td className={cn(cell, "text-right font-semibold rupiah")}>
                  {formatRupiah(customer.yearlyValue, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-(--soft)">
        {toGreet.length > MAX_ROWS && `${copy.moreRows(count.format(MAX_ROWS), count.format(toGreet.length))} `}
        {insight.counts.active > 0 && `${copy.activeNote(insight.counts.active, count.format(insight.counts.active))} `}
        {copy.estimateNote}
      </p>

      <div className="mt-8 max-w-3xl">
        <p className="leading-snug">{copy.growthNote}</p>
        <p className="mt-4 font-semibold">{copy.ctaTitle}</p>
        <ActionButton
          variant="signal"
          href={whatsappUrl(copy.auditMessage(count.format(insight.counts.late), count.format(insight.counts.lost), lost))}
          className="mt-4 w-full sm:w-auto"
        >
          {AUDIT_LABEL[locale]}
        </ActionButton>
        <p className="mt-2 text-(--soft)">{AUDIT_NOTE[locale]}</p>
      </div>
    </div>
  );
}
