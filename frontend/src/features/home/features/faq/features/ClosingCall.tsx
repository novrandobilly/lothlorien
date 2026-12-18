import { AuditCall } from "@/components/AuditCall";
import type { Locale } from "@/lib/i18n";
import { ChairRow } from "../../../components/ChairRow";

interface ClosingCallProps {
  title: string;
  body: string;
  locale: Locale;
}

export function ClosingCall({ title, body, locale }: ClosingCallProps) {
  return (
    <div>
      <ChairRow areBack />
      <div className="mt-12 grid items-end gap-x-16 gap-y-8 lg:mt-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <h2 className="display max-w-[14ch] text-[clamp(2.5rem,6.8vw,5.75rem)] leading-[0.96]">{title}</h2>
        <div>
          <p className="max-w-[44ch] text-lg leading-normal">{body}</p>
          <AuditCall locale={locale} className="mt-6" />
        </div>
      </div>
    </div>
  );
}
