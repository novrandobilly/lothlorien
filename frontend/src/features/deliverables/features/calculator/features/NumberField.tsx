import type { Locale } from "@/lib/i18n";
import type { FieldCopy } from "../constants";

interface NumberFieldProps {
  id: string;
  field: FieldCopy;
  value: number;
  onChange: (value: number) => void;
  locale: Locale;
  /** Shows "Rp" in front and groups the digits. */
  isRupiah?: boolean;
}

const MAX_VALUE = 999_999_999_999;

/** A whole number typed as text, so the digits can be grouped while typing. */
export function NumberField({ id, field, value, onChange, locale, isRupiah }: NumberFieldProps) {
  const shown = value === 0 ? "" : new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US").format(value);

  return (
    <div>
      <label htmlFor={id} className="block text-lg leading-snug font-semibold">
        {field.label}
      </label>
      <p id={`${id}-hint`} className="mt-1 leading-snug text-(--soft)">
        {field.hint}
      </p>
      <div className="mt-3 flex min-h-14 items-center gap-3 rounded-sm border border-(--line) bg-(--panel) px-4 focus-within:border-(--text)">
        {isRupiah && <span className="text-(--soft)">Rp</span>}
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          aria-describedby={`${id}-hint`}
          value={shown}
          placeholder="0"
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "");
            onChange(Math.min(Number(digits || 0), MAX_VALUE));
          }}
          className="w-full min-w-0 bg-transparent py-3 text-xl rupiah outline-none placeholder:text-(--soft)"
        />
        {field.unit && <span className="text-(--soft)">{field.unit}</span>}
      </div>
    </div>
  );
}
