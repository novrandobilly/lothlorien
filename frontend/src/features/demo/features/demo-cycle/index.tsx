import { analyzePurchases, formatRupiah } from "@/components/retention/lost-value";
import { sampleSales } from "@/components/retention/sample-sales";
import type { Locale } from "@/lib/i18n";
import { demoCycleCopy } from "./constants";
import { DownloadSample } from "./features/DownloadSample";
import { MessageList, type MessageItem } from "./features/MessageList";
import { NextSteps } from "./features/NextSteps";
import { SalesPreview } from "./features/SalesPreview";
import { StepBlock } from "./features/StepBlock";

interface DemoCycleSectionProps {
  locale: Locale;
}

/** Each customer's most bought product, so the message can mention it. */
function favoriteProducts(locale: Locale): Map<string, string> {
  const tally = new Map<string, Map<string, number>>();
  for (const sale of sampleSales(locale)) {
    const products = tally.get(sale.customer) ?? new Map<string, number>();
    products.set(sale.product, (products.get(sale.product) ?? 0) + 1);
    tally.set(sale.customer, products);
  }
  return new Map(
    [...tally].map(([customer, products]) => [customer, [...products].sort((a, b) => b[1] - a[1])[0][0]]),
  );
}

/** One full round on sample data: the sales record, who stopped buying, their messages, and what comes next. */
export function DemoCycleSection({ locale }: DemoCycleSectionProps) {
  const copy = demoCycleCopy[locale];
  const sales = sampleSales(locale);
  const insight = analyzePurchases(sales);
  const favorites = favoriteProducts(locale);
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const date = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", { dateStyle: "long", timeZone: "UTC" });

  const items: MessageItem[] = insight.customers
    .filter((customer) => customer.status !== "active")
    .sort((a, b) => b.yearlyValue - a.yearlyValue)
    .map((customer) => ({
      name: customer.name,
      status: customer.status,
      daysSinceLast: customer.daysSinceLast,
      rhythmDays: customer.rhythmDays,
      yearlyValue: customer.yearlyValue,
      draft: copy.messages.draft({
        name: customer.name,
        product: favorites.get(customer.name) ?? "",
        status: customer.status,
      }),
    }));

  return (
    <section data-light="day">
      <div className="mx-auto max-w-5xl px-5 pt-24 pb-20 sm:px-8 lg:pt-28">
        <p className="inline-block rounded-sm bg-(--hover) px-3 py-1 font-semibold">{copy.badge}</p>
        <h1 className="mt-4 text-[1.75rem] leading-tight font-semibold">{copy.title}</h1>
        <p className="mt-1 text-(--soft)">{copy.intro}</p>

        <div className="mt-8 grid gap-10">
          <StepBlock label={copy.step("1")} title={copy.sales.title}>
            <p className="mb-4 max-w-3xl leading-snug">
              {copy.sales.detail(count.format(sales.length), count.format(insight.customers.length))}
            </p>
            <SalesPreview sales={sales} copy={copy.sales} locale={locale} />
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <DownloadSample label={copy.sales.download} locale={locale} />
              <p className="text-(--soft)">{copy.sales.downloadHint}</p>
            </div>
          </StepBlock>

          <StepBlock label={copy.step("2")} title={copy.check.title}>
            <div className="max-w-3xl">
              <p className="text-xl leading-snug font-semibold">{copy.check.summary(count.format(items.length))}</p>
              <p className="mt-1 text-lg leading-snug">
                {copy.check.potential(formatRupiah(insight.yearlyIfBack, locale))}
              </p>
              <p className="mt-3">
                {copy.check.counts(
                  count.format(insight.counts.active),
                  count.format(insight.counts.late),
                  count.format(insight.counts.lost),
                )}
              </p>
              <p className="mt-1 text-(--soft)">{copy.check.asOf(date.format(insight.asOf))}</p>
            </div>
          </StepBlock>

          <StepBlock label={copy.step("3")} title={copy.messages.title}>
            <p className="mb-4 max-w-3xl leading-snug">{copy.messages.detail}</p>
            <MessageList items={items} locale={locale} />
          </StepBlock>

          <StepBlock label={copy.step("4")} title={copy.next.title}>
            <NextSteps copy={copy.next} locale={locale} />
          </StepBlock>
        </div>
      </div>
    </section>
  );
}

export default DemoCycleSection;
