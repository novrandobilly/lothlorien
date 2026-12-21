import { ActionButton } from "@/components/ui/ActionButton";
import { whatsappUrl } from "@/constants/contact";
import { localePath, type Locale } from "@/lib/i18n";
import type { DemoCycleCopy } from "../constants";

interface NextStepsProps {
  copy: DemoCycleCopy["next"];
  locale: Locale;
}

/** What Envien Studio sets up so the round repeats on its own, then the two ways forward. */
export function NextSteps({ copy, locale }: NextStepsProps) {
  return (
    <div className="max-w-3xl">
      <p className="leading-snug">{copy.detail}</p>
      <ol className="mt-4 grid gap-3">
        {copy.steps.map((step, index) => (
          <li key={step} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 leading-snug">
            <span className="flex size-6 items-center justify-center rounded-full bg-(--hover) text-sm font-semibold">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-(--soft)">{copy.schedule}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div>
          <ActionButton variant="signal" href={whatsappUrl(copy.contactMessage)} className="w-full sm:w-auto">
            {copy.contact}
          </ActionButton>
        </div>
        <div>
          <ActionButton
            variant="solid"
            href={localePath(locale, "/calculator")}
            className="w-full sm:w-auto"
          >
            {copy.calculator}
          </ActionButton>
          <p className="mt-2 text-(--soft)">{copy.calculatorNote}</p>
        </div>
      </div>
    </div>
  );
}
