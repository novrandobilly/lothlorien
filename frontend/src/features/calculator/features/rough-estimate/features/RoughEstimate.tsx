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
import { RETURN_SHARE_COPY, RETURN_SHARES, STARTING_SHARE } from "../../../components/return-share";
import { StatCard } from "../../../components/StatCard";
import { roughEstimateCopy, STARTING_INPUT } from "../constants";
import { NumberField } from "./NumberField";

interface RoughEstimateProps {
  locale: Locale;
}

/** For owners without a file: two numbers they remember and two choices, no exact dates needed. */
export function RoughEstimate({ locale }: RoughEstimateProps) {
  const [input, setInput] = useState<LostEstimateInput>(STARTING_INPUT);
  const [share, setShare] = useState(STARTING_SHARE);
  const [isEdited, setIsEdited] = useState(false);
  const copy = roughEstimateCopy[locale];
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");

  const update = (field: keyof LostEstimateInput) => (value: number) => {
    setInput((current) => ({ ...current, [field]: value }));
    setIsEdited(true);
  };

  const lost = formatRupiah(estimateLostValue(input), locale);
  const yearly = formatRupiah(estimateYearlyReturn(input, share), locale);
  const customers = count.format(input.lostCustomers);

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
      <form className="grid content-start gap-6" onSubmit={(event) => event.preventDefault()}>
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
        <div aria-live="polite" className="grid gap-2">
          <StatCard
            label={copy.lostTitle}
            value={lost}
            note={copy.lostExplain(customers, count.format(input.monthsGone))}
            isLarge
          />
          <StatCard
            label={copy.returnTitle}
            value={yearly}
            note={copy.returnExplain(count.format(returningCustomers(input.lostCustomers, share)))}
            isReturn
            isLarge
          />
        </div>
        <p className="mt-2 text-(--soft)">
          {!isEdited && `${SAMPLE_LABEL[locale]}. `}
          {copy.estimateNote}
        </p>

        <div className="mt-6">
          <p className="font-semibold">{copy.ctaTitle}</p>
          <ActionButton
            variant="signal"
            href={whatsappUrl(copy.auditMessage(customers, lost))}
            className="mt-4 w-full sm:w-auto"
          >
            {AUDIT_LABEL[locale]}
          </ActionButton>
          <p className="mt-2 text-(--soft)">{AUDIT_NOTE[locale]}</p>
        </div>
      </div>
    </div>
  );
}
