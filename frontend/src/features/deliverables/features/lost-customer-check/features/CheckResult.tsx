import { formatRupiah, returningCustomers, type CustomerStatus, type FileInsight } from "@/components/retention/lost-value";
import { ActionButton } from "@/components/ui/ActionButton";
import { AUDIT_NOTE, whatsappUrl } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { ChoiceGroup } from "../../../components/ChoiceGroup";
import { ResultFigure } from "../../../components/ResultFigure";
import { RETURN_SHARE_COPY, RETURN_SHARES } from "../../../components/return-share";
import type { LostCustomerCheckCopy } from "../constants";

interface CheckResultProps {
  insight: FileInsight;
  share: number;
  onShareChange: (share: number) => void;
  copy: LostCustomerCheckCopy;
  locale: Locale;
  ctaLabel: string;
}

const STATUSES: CustomerStatus[] = ["active", "late", "lost"];
const TOP_COUNT = 5;

export function CheckResult({ insight, share, onShareChange, copy, locale, ctaLabel }: CheckResultProps) {
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const gone = insight.counts.late + insight.counts.lost;
  const returning = returningCustomers(gone, share);
  // The average late or stopped customer, times how many come back, so the count and the rupiah agree.
  const yearlyBack = gone > 0 ? Math.round((insight.yearlyIfBack / gone) * returning) : 0;
  const lost = formatRupiah(insight.totalLost, locale);
  const top = insight.customers
    .filter((customer) => customer.status !== "active")
    .sort((a, b) => b.yearlyValue - a.yearlyValue)
    .slice(0, TOP_COUNT);

  return (
    <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-x-24">
      <div>
        <dl className="grid grid-cols-3 gap-1.5">
          {STATUSES.map((status) => (
            <div key={status} className="rounded-sm bg-(--panel) px-4 py-5">
              <dt className="leading-tight text-(--soft)">{copy.statuses[status]}</dt>
              <dd
                className={cn(
                  "mt-2 text-[clamp(2rem,5vw,3rem)] leading-none rupiah",
                  status !== "active" && "font-semibold",
                )}
              >
                {count.format(insight.counts[status])}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-(--soft)">{copy.statusHint}</p>

        {top.length > 0 && (
          <div className="mt-12">
            <p className="text-lg font-semibold">{copy.topTitle}</p>
            <p className="mt-1 text-(--soft)">{copy.topHint}</p>
            <ul className="mt-4 border-b border-(--line)">
              {top.map((customer, index) => (
                <li
                  key={`${customer.name}-${index}`}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-t border-(--line) py-3"
                >
                  <span>
                    <span className="block truncate text-lg leading-tight font-semibold">{customer.name}</span>
                    <span className="mt-1 block leading-snug text-(--soft)">
                      {copy.statuses[customer.status]}, {copy.daysGone(count.format(customer.daysSinceLast))}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block text-lg rupiah">{formatRupiah(customer.yearlyValue, locale)}</span>
                    <span className="block text-(--soft)">{copy.perYear}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <div aria-live="polite" className="grid gap-10 border-t border-(--line) pt-8">
          <ResultFigure title={copy.lostTitle} amount={lost} explain={copy.lostExplain(count.format(gone))} />
          <ResultFigure
            title={copy.returnTitle}
            amount={formatRupiah(yearlyBack, locale)}
            explain={copy.returnExplain(count.format(returning))}
            isReturn
          />
        </div>
        <div className="mt-8">
          <ChoiceGroup
            name="check-share"
            label={RETURN_SHARE_COPY[locale].label}
            hint={RETURN_SHARE_COPY[locale].hint}
            options={RETURN_SHARES[locale]}
            value={share}
            onChange={onShareChange}
          />
        </div>
        <p className="mt-8 max-w-[52ch] text-lg leading-snug">{copy.growthNote}</p>
        <p className="mt-3 text-(--soft)">{copy.estimateNote}</p>

        <div className="mt-12 border-t border-(--line) pt-8">
          <p className="max-w-[36ch] text-xl leading-snug font-semibold">{copy.ctaTitle}</p>
          <ActionButton
            variant="signal"
            href={whatsappUrl(
              copy.auditMessage(count.format(insight.counts.late), count.format(insight.counts.lost), lost),
            )}
            className="mt-6 w-full sm:w-auto"
          >
            {ctaLabel}
          </ActionButton>
          <p className="mt-3">{AUDIT_NOTE[locale]}</p>
        </div>
      </div>
    </div>
  );
}
