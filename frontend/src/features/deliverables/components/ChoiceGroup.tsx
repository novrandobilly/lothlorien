import { cn } from "@/lib/utils";

export interface Choice {
  value: number;
  label: string;
}

interface ChoiceGroupProps {
  name: string;
  label: string;
  hint?: string;
  options: Choice[];
  value: number;
  onChange: (value: number) => void;
}

/** A few plain choices instead of a number nobody knows by heart. */
export function ChoiceGroup({ name, label, hint, options, value, onChange }: ChoiceGroupProps) {
  return (
    <fieldset>
      <legend className="text-lg leading-snug font-semibold">{label}</legend>
      {hint && <p className="mt-1 leading-snug text-(--soft)">{hint}</p>}
      <div className={cn("mt-3 grid gap-1.5", options.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-13 cursor-pointer items-center justify-center rounded-sm border px-2 text-center leading-tight font-semibold transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--text)",
              option.value === value
                ? "border-(--solid) bg-(--solid) text-(--on-solid)"
                : "border-(--line) bg-(--panel) hover:bg-(--hover)",
            )}
          >
            <input
              type="radio"
              name={name}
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
