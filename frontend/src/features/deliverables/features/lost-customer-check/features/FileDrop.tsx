import { useState } from "react";
import { FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileDropProps {
  label: string;
  hint: string;
  isReading: boolean;
  readingLabel: string;
  onFile: (file: File) => void;
}

/** A file input the owner can also drop a file onto. The file goes to the page, never to a server. */
export function FileDrop({ label, hint, isReading, readingLabel, onFile }: FileDropProps) {
  const [isOver, setIsOver] = useState(false);

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsOver(false);
        const file = event.dataTransfer.files[0];
        if (file) onFile(file);
      }}
      className={cn(
        "flex min-h-56 cursor-pointer flex-col items-center justify-center gap-4 rounded-sm border border-dashed px-6 py-10 text-center transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--text)",
        isOver ? "border-(--text) bg-(--hover)" : "border-(--line) bg-(--panel) hover:bg-(--hover)",
      )}
    >
      <FileSpreadsheet aria-hidden="true" className="size-9 text-(--soft)" strokeWidth={1.5} />
      <span className="text-xl leading-snug font-semibold">{isReading ? readingLabel : label}</span>
      <span className="max-w-[44ch] leading-snug text-(--soft)">{hint}</span>
      <input
        type="file"
        accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="sr-only"
        disabled={isReading}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.target.value = "";
        }}
      />
    </label>
  );
}
