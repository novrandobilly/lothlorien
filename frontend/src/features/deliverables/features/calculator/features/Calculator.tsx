"use client";

import { useState } from "react";
import {
  estimateLostValue,
  estimateYearlyReturn,
  formatRupiah,
  returningCustomers,
  type LostEstimateInput,
} from "@/components/retention/lost-value";
import { SAMPLE_LABEL } from "@/components/retention/constants";
import { ActionButton } from "@/components/ui/ActionButton";
import { AUDIT_LABEL, AUDIT_NOTE, whatsappUrl } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";
import { ChoiceGroup } from "../../../components/ChoiceGroup";
import { ResultFigure } from "../../../components/ResultFigure";
import { RETURN_SHARE_COPY, RETURN_SHARES, STARTING_SHARE } from "../../../components/return-share";
import { calculatorCopy, STARTING_INPUT } from "../constants";
import { NumberField } from "./NumberField";

interface CalculatorProps {
  locale: Locale;
}

/** For owners without a file: two numbers they remember and two choices, no exact dates needed. */
export function Calculator({ locale }: CalculatorProps) {
  const [input, setInput] = useState<LostEstimateInput>(STARTING_INPUT);
  const [share, setShare] = useState(STARTING_SHARE);
  const [isEdited, setIsEdited] = useState(false);
  const copy = calculatorCopy[locale];
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");

  const update = (field: keyof LostEstimateInput) => (value: number) => {
    setInput((current) => ({ ...current, [field]: value }));
    setIsEdited(true);
  };

  const lost = formatRupiah(estimateLostValue(input), locale);
  const yearly = formatRupiah(estimateYearlyReturn(input, share), locale);
  const customers = count.format(input.lostCustomers);

  return (
    <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:gap-x-24">
      <form className="grid content-start gap-8" onSubmit={(event) => event.preventDefault()}>
        <NumberField
          id="lostCustomers"
          field={copy.lostCustomers}
          value={input.lostCustomers}
          locale={locale}
          onChange={update("lostCustomers")}
        />
        <NumberField
          id="spendPerPurchase"
          field={copy.spendPerPurchase}
          value={input.spendPerPurchase}
          locale={locale}
          isRupiah
          onChange={update("spendPerPurchase")}
        />
        <ChoiceGroup
          name="purchasesPerYear"
          label={copy.purchasesPerYear.label}
          hint={copy.purchasesPerYear.hint}
          options={copy.purchasesPerYear.options}
          value={input.purchasesPerYear}
          onChange={update("purchasesPerYear")}
        />
        <ChoiceGroup
          name="monthsGone"
          label={copy.monthsGone.label}
          hint={copy.monthsGone.hint}
          options={copy.monthsGone.options}
          value={input.monthsGone}
          onChange={update("monthsGone")}
        />
        <ChoiceGroup
          name="calculator-share"
          label={RETURN_SHARE_COPY[locale].label}
          hint={RETURN_SHARE_COPY[locale].hint}
          options={RETURN_SHARES[locale]}
          value={share}
          onChange={setShare}
        />
      </form>

      <div className="lg:sticky lg:top-8 lg:self-start">
        <div aria-live="polite" className="grid gap-10 border-t border-(--line) pt-8">
          <ResultFigure
            title={copy.lostTitle}
            amount={lost}
            explain={copy.lostExplain(customers, count.format(input.monthsGone))}
          />
          <ResultFigure
            title={copy.returnTitle}
            amount={yearly}
            explain={copy.returnExplain(count.format(returningCustomers(input.lostCustomers, share)))}
            isReturn
          />
        </div>
        <p className="mt-6 text-(--soft)">
          {!isEdited && `${SAMPLE_LABEL[locale]}. `}
          {copy.estimateNote}
        </p>

        <div className="mt-12 border-t border-(--line) pt-8">
          <p className="max-w-[40ch] text-xl leading-snug font-semibold">{copy.ctaTitle}</p>
          <ActionButton
            variant="signal"
            href={whatsappUrl(copy.auditMessage(customers, lost))}
            className="mt-6 w-full sm:w-auto"
          >
            {AUDIT_LABEL[locale]}
          </ActionButton>
          <p className="mt-3">{AUDIT_NOTE[locale]}</p>
        </div>
      </div>
    </div>
  );
}
