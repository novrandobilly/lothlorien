import { cn } from "@/lib/utils";
import type { ShareOption } from "../constants";

interface ShareChoiceProps {
  label: string;
  hint: string;
  options: ShareOption[];
  value: number;
  onChange: (value: number) => void;
}

/** The owner's own guess of how many come back, as three plain choices. */
export function ShareChoice({ label, hint, options, value, onChange }: ShareChoiceProps) {
  return (
    <fieldset>
      <legend className="text-lg leading-snug font-semibold">{label}</legend>
      <p className="mt-1 leading-snug text-(--soft)">{hint}</p>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-13 cursor-pointer items-center justify-center rounded-sm border px-2 text-center font-semibold transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--text)",
              option.value === value
                ? "border-(--solid) bg-(--solid) text-(--on-solid)"
                : "border-(--line) bg-(--panel) hover:bg-(--hover)",
            )}
          >
            <input
              type="radio"
              name="share"
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
