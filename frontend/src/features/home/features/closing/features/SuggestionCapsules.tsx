import type { formCopy } from "../constants";

interface SuggestionCapsulesProps {
  hint: string;
  suggestions: (typeof formCopy)["id"]["suggestions"];
  story: string;
  onChange: (story: string) => void;
}

/** A tap adds a full sentence to the story, a second tap takes it out again. */
export function SuggestionCapsules({
  hint,
  suggestions,
  story,
  onChange,
}: SuggestionCapsulesProps) {
  const toggle = (sentence: string) => {
    const next = story.includes(sentence)
      ? story.replace(sentence, "").replace(/\n{2,}/g, "\n")
      : `${story.trimEnd()}\n${sentence}`;
    onChange(next.trim());
  };

  return (
    <div role="group" aria-label={hint}>
      <p>{hint}</p>
      <div className="mt-1.5 mb-2 flex flex-wrap gap-1.5">
        {suggestions.map(({ label, sentence }) => (
          <button
            key={label}
            type="button"
            aria-pressed={story.includes(sentence)}
            onClick={() => toggle(sentence)}
            className="min-h-9 rounded-full border-[1.5px] border-ink bg-white px-3 text-[15px] font-bold transition-colors aria-pressed:bg-ink aria-pressed:text-white motion-reduce:transition-none [@media(hover:hover)]:not-aria-pressed:hover:bg-mint-soft"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
