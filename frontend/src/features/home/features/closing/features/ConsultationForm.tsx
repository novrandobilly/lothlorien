"use client";

import { useState } from "react";
import { WHATSAPP_URL } from "@/constants/contact";
import type { formCopy } from "../constants";
import { SuggestionCapsules } from "./SuggestionCapsules";
import { TextField } from "./TextField";

const FIELD_CLASS =
  "mt-1 block w-full rounded-xl bg-white px-3.5 py-2 text-base outline-none transition-colors placeholder:text-ink/65 focus:bg-mint-soft motion-reduce:transition-none";

interface ConsultationFormProps {
  copy: (typeof formCopy)["id"];
}

/** There is no backend: the form writes a WhatsApp message, which the visitor sends. */
export function ConsultationForm({ copy }: ConsultationFormProps) {
  const [story, setStory] = useState("");
  const [messageUrl, setMessageUrl] = useState<string>();

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      copy.greeting,
      "",
      `${copy.name}: ${data.get("name")}`,
      `${copy.email}: ${data.get("email")}`,
      `${copy.phone}: ${data.get("phone")}`,
      "",
      `${copy.story}:`,
      story.trim(),
    ].join("\n");
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");
    setMessageUrl(url);
  };

  return (
    <form onSubmit={submit} className="w-full max-w-[480px] rounded-3xl bg-white/85 px-5 py-5 text-[15px] text-ink backdrop-blur-sm sm:px-6 desk:justify-self-end">
      <h3 className="heading mb-3 text-[25px] leading-none">{copy.title}</h3>
      <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextField label={copy.name} name="name" autoComplete="name" className={FIELD_CLASS} />
        </div>
        <TextField
          label={copy.email}
          name="email"
          type="email"
          autoComplete="email"
          className={FIELD_CLASS}
        />
        <TextField
          label={copy.phone}
          name="phone"
          type="tel"
          autoComplete="tel"
          className={FIELD_CLASS}
        />
        <div className="sm:col-span-2">
          <label htmlFor="story" className="font-bold">
            {copy.story}
          </label>
          <SuggestionCapsules
            hint={copy.hint}
            suggestions={copy.suggestions}
            story={story}
            onChange={setStory}
          />
          <textarea
            id="story"
            name="story"
            required
            rows={3}
            value={story}
            placeholder={copy.placeholder}
            onChange={(event) => setStory(event.target.value)}
            className={`${FIELD_CLASS} leading-normal`}
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-3.5 w-full rounded-full bg-sun px-6 py-3 text-[17px] font-extrabold transition-transform duration-[160ms] ease-out-soft active:scale-[.98] motion-reduce:transition-none"
      >
        {copy.submit}
      </button>
      <div aria-live="polite">
        {messageUrl && (
          <p className="mt-3 leading-normal">
            {copy.sent}{" "}
            {/* For browsers that blocked the new tab. */}
            <a
              href={messageUrl}
              target="_blank"
              rel="noopener"
              className="font-extrabold underline underline-offset-4"
            >
              {copy.openAgain}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
