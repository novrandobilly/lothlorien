import type { ColumnChoice, ColumnId } from "../read-file";

interface ColumnPickerProps {
  title: string;
  labels: Record<ColumnId, string>;
  placeholder: string;
  headers: string[];
  value: ColumnChoice;
  onChange: (value: ColumnChoice) => void;
}

const COLUMNS: ColumnId[] = ["customer", "date", "amount"];

/** Shows the columns we guessed, so the owner can correct them. */
export function ColumnPicker({ title, labels, placeholder, headers, value, onChange }: ColumnPickerProps) {
  return (
    <fieldset>
      <legend className="text-lg font-semibold">{title}</legend>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {COLUMNS.map((column) => (
          <label key={column} className="block">
            <span className="block text-(--soft)">{labels[column]}</span>
            <select
              value={value[column]}
              onChange={(event) => onChange({ ...value, [column]: Number(event.target.value) })}
              className="mt-1.5 min-h-13 w-full cursor-pointer rounded-sm border border-(--line) bg-(--panel) px-3 text-(--text) focus:border-(--text) focus:outline-none"
            >
              <option value={-1}>{placeholder}</option>
              {headers.map((header, index) => (
                <option key={index} value={index}>
                  {header || `#${index + 1}`}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
