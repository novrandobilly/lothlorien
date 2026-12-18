import { cn } from "@/lib/utils";

interface ResultFigureProps {
  title: string;
  amount: string;
  explain: string;
  /** Orange is kept for customers who come back. */
  isReturn?: boolean;
}

export function ResultFigure({ title, amount, explain, isReturn }: ResultFigureProps) {
  return (
    <div>
      <p className="text-lg font-semibold">{title}</p>
      <p
        className={cn(
          "mt-2 text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.95] rupiah tracking-[-0.03em] break-words",
          isReturn && "text-signal",
        )}
      >
        {amount}
      </p>
      <p className="mt-3 max-w-[40ch] leading-snug text-(--soft)">{explain}</p>
    </div>
  );
}
