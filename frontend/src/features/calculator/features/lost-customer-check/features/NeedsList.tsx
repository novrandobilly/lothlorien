import { ShieldCheck } from "lucide-react";
import type { LostCustomerCheckCopy } from "../constants";
import type { ColumnId } from "../read-file";

interface NeedsListProps {
  copy: LostCustomerCheckCopy;
}

const COLUMNS: ColumnId[] = ["customer", "date", "amount"];

/** What the file needs, said before the upload, so the owner knows nothing else is taken. */
export function NeedsList({ copy }: NeedsListProps) {
  return (
    <div className="rounded-sm border border-(--line) p-5">
      <p className="font-semibold">{copy.needsTitle}</p>
      <ol className="mt-3 grid gap-3">
        {COLUMNS.map((column, index) => (
          <li key={column} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-(--hover) text-sm font-semibold">
              {index + 1}
            </span>
            <span>
              <span className="block font-semibold">{copy.needs[column].label}</span>
              <span className="block leading-snug text-(--soft)">{copy.needs[column].detail}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-(--soft)">{copy.ignored}</p>
      <p className="mt-4 flex gap-2 border-t border-(--line) pt-4 leading-snug">
        <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
        {copy.privacy}
      </p>
    </div>
  );
}
