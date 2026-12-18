import { AuditCall } from "@/components/AuditCall";
import { Seat } from "@/components/retention/Seat";
import type { Locale } from "@/lib/i18n";
import { FIRST_CLIENT_SLOTS, firstClientsCopy } from "./constants";
import { RoleList } from "./features/RoleList";

interface FirstClientsSectionProps {
  locale: Locale;
}

export function FirstClientsSection({ locale }: FirstClientsSectionProps) {
  const copy = firstClientsCopy[locale];

  return (
    <section data-light="morning">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-2 xl:gap-x-24">
          <div>
            <h2 className="display max-w-[12ch] text-[clamp(2.125rem,5vw,4rem)]">{copy.title}</h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-normal">{copy.body}</p>
          </div>
          <div aria-hidden="true" className="flex gap-[6%]">
            {Array.from({ length: FIRST_CLIENT_SLOTS }, (_, slot) => (
              <Seat key={slot} state="empty" className="w-[22%]" />
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-2 xl:gap-x-24">
          <RoleList title={copy.ours.title} items={copy.ours.items} />
          <RoleList title={copy.yours.title} items={copy.yours.items} />
        </div>
        <p className="mt-6 text-(--soft)">{copy.privacy}</p>
        <AuditCall locale={locale} className="mt-12" />
      </div>
    </section>
  );
}

export default FirstClientsSection;
