import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  note?: string;
  /** Orange is kept for customers who come back. */
  isReturn?: boolean;
  isLarge?: boolean;
}

/** One labelled figure in a plain box. */
export function StatCard({ label, value, note, isReturn, isLarge }: StatCardProps) {
  return (
    <div className="flex flex-col rounded-sm border border-(--line) bg-(--panel) p-4 sm:p-5">
      <p className="leading-tight text-(--soft)">{label}</p>
      <p
        className={cn(
          "leading-none font-semibold rupiah break-words",
          // Without a note, the figure sits at the bottom so a row of cards lines up when labels wrap.
          note ? "mt-2" : "mt-auto pt-2",
          isLarge ? "text-[clamp(1.75rem,3.2vw,2.5rem)]" : "text-[1.75rem]",
          isReturn && "text-signal",
        )}
      >
        {value}
      </p>
      {note && <p className="mt-2 leading-snug text-(--soft)">{note}</p>}
    </div>
  );
}
