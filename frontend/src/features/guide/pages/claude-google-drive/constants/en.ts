import type { GuideContent } from "../../../constants";

// Text in [square brackets] is still empty. Envien fills it in.
export const en: GuideContent = {
  lead: "[Two sentences: what files and reports looked like before, and what changed after setting this up.]",
  meta: ["Written by Envien", "Updated [date]", "Tested with [version and plan]"],
  requirements: [
    { tool: "Claude", label: "Claude account [plan used]" },
    { tool: "Google Drive", label: "Google Drive account" },
    { label: "Setup time: [estimate]" },
  ],
  sections: [
    {
      id: "the-problem",
      title: "The problem",
      blocks: [
        {
          type: "text",
          text: "[One real moment before this was set up. Who, when, and what it led to.]",
        },
      ],
    },
    {
      id: "quick-start",
      title: "Quick start",
      blocks: [
        {
          type: "quick-start",
          intro: "Already comfortable with Claude and Google Drive? This is the short version. The details are below.",
          steps: [
            "[First short step]",
            "[Second short step]",
            "[Third short step]",
          ],
          prompt: "[Ready-to-use prompt]",
        },
      ],
    },
    {
      id: "how-to-set-it-up",
      title: "How to set it up",
      blocks: [
        {
          type: "text",
          text: "[Step by step. Screenshots only where a reader might hesitate.]",
        },
        {
          type: "screenshot",
          alt: "Real screenshot",
          caption: "[What to look at in this picture]",
        },
      ],
    },
    {
      id: "what-stuck",
      title: "What stuck",
      blocks: [
        {
          type: "text",
          text: "[Real use after a while. Before and after.]",
        },
        {
          type: "prompt",
          title: "The prompt we use",
          prompt: "[Paste the real prompt here]",
        },
      ],
    },
    {
      id: "what-did-not-work",
      title: "What did not work",
      blocks: [
        {
          type: "text",
          text: "[What failed, what was wrong, and what is still done by hand.]",
        },
      ],
    },
    {
      id: "opportunities",
      title: "Opportunities for your business",
      blocks: [
        {
          type: "text",
          text: "[Other work in the business that could use the same approach.]",
        },
      ],
    },
    {
      id: "try-it-today",
      title: "Try it today",
      blocks: [
        {
          type: "text",
          text: "[One small experiment for the reader.]",
        },
      ],
    },
  ],
  updates: ["[Date. What changed, and which part was rewritten.]"],
  related: ["claude-google-calendar", "claude-notion", "claude-zoom"],
};
