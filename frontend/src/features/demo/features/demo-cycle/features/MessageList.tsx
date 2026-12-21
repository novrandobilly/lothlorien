"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { formatRupiah, type CustomerStatus } from "@/components/retention/lost-value";
import type { Locale } from "@/lib/i18n";
import { demoCycleCopy } from "../constants";

export interface MessageItem {
  name: string;
  status: CustomerStatus;
  daysSinceLast: number;
  rhythmDays: number;
  yearlyValue: number;
  draft: string;
}

interface MessageListProps {
  items: MessageItem[];
  locale: Locale;
}

const FIRST_SHOWN = 6;

/** A draft per customer, biggest yearly value first. The owner edits it, then copies it out. */
export function MessageList({ items, locale }: MessageListProps) {
  const copy = demoCycleCopy[locale].messages;
  const count = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US");
  const [messages, setMessages] = useState(() => items.map((item) => item.draft));
  const [copied, setCopied] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? items : items.slice(0, FIRST_SHOWN);

  async function copyMessage(index: number, field: HTMLTextAreaElement | null) {
    try {
      await navigator.clipboard.writeText(messages[index]);
      setCopied(index);
    } catch {
      // Some browsers refuse the clipboard API; selecting the text and copying the old way still works there.
      field?.select();
      if (document.execCommand("copy")) setCopied(index);
    }
  }

  return (
    <>
      <ul className="grid gap-3">
        {shown.map((item, index) => (
          <li
            key={item.name}
            className="grid gap-3 rounded-sm border border-(--line) p-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-5"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="mt-0.5">{copy.statuses[item.status]}</p>
              <p className="mt-0.5 leading-snug text-(--soft)">
                {copy.meta(count.format(item.daysSinceLast), count.format(Math.round(item.rhythmDays)))}
              </p>
              <p className="mt-1 font-semibold rupiah">{copy.yearly(formatRupiah(item.yearlyValue, locale))}</p>
            </div>
            <div>
              <textarea
                aria-label={copy.editLabel(item.name)}
                value={messages[index]}
                onChange={(event) => {
                  const next = [...messages];
                  next[index] = event.target.value;
                  setMessages(next);
                  setCopied(null);
                }}
                rows={3}
                className="block w-full resize-y rounded-sm border border-(--line) bg-(--ground) p-3 leading-snug"
              />
              <button
                type="button"
                onClick={(event) => copyMessage(index, event.currentTarget.parentElement?.querySelector("textarea") ?? null)}
                className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm border border-(--line) px-4 font-semibold hover:bg-(--hover)"
              >
                {copied === index ? (
                  <Check aria-hidden="true" className="size-4" strokeWidth={2} />
                ) : (
                  <Copy aria-hidden="true" className="size-4" strokeWidth={2} />
                )}
                <span aria-live="polite">{copied === index ? copy.copied : copy.copy}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      {!showAll && items.length > FIRST_SHOWN && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-3 min-h-11 font-semibold underline underline-offset-[6px] hover:decoration-2"
        >
          {copy.showAll(count.format(items.length))}
        </button>
      )}
    </>
  );
}
