import { ActionButton } from "@/components/ui/ActionButton";
import { AUDIT_LABEL, AUDIT_NOTE, AUDIT_URL } from "@/constants/contact";
import type { Locale } from "@/lib/i18n";

interface AuditCallProps {
  locale: Locale;
  className?: string;
}

/** The site's one call to action, always with what happens after the tap. */
export function AuditCall({ locale, className }: AuditCallProps) {
  return (
    <div className={className}>
      <ActionButton variant="signal" href={AUDIT_URL[locale]} className="w-full sm:w-auto">
        {AUDIT_LABEL[locale]}
      </ActionButton>
      <p className="mt-3">{AUDIT_NOTE[locale]}</p>
    </div>
  );
}
