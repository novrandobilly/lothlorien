import { useState } from "react";
import { Upload } from "lucide-react";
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
        "flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed px-6 py-8 text-center transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--text)",
        isOver ? "border-(--text) bg-(--hover)" : "border-(--line) hover:bg-(--hover)",
      )}
    >
      <Upload aria-hidden="true" className="size-7 text-(--soft)" strokeWidth={1.75} />
      <span className="text-lg font-semibold">{isReading ? readingLabel : label}</span>
      {!isReading && <span className="text-(--soft)">{hint}</span>}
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
