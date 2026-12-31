import cariGoogleSlides from "@/assets/guides/claude-google-slides/1-cari-google-slides.webp";
import klikAdd from "@/assets/guides/claude-google-slides/2-klik-add.webp";
import klikConnectAll from "@/assets/guides/claude-google-slides/3-klik-connect-all.webp";
import pilihAkunGoogle from "@/assets/guides/claude-google-slides/4-pilih-akun-google.webp";
import aturIzin from "@/assets/guides/claude-google-slides/5-atur-izin.webp";
import hasilSlide from "@/assets/guides/claude-google-slides/hasil-slide.webp";
import limaPertanyaan from "@/assets/guides/claude-google-slides/lima-pertanyaan.webp";
import premortem from "@/assets/guides/claude-google-slides/premortem.webp";
import modeManual from "@/assets/guides/google-workspace/mode-manual.webp";
import workspaceTerhubung from "@/assets/guides/google-workspace/workspace-terhubung.webp";
import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const en: GuideContent = {
  lead: "Claude can turn an idea or data into slides in Google Slides. This guide covers how to make them, then how to make sure you are ready to present them.",
  meta: [
    "Written by Envien",
    "Updated December 31, 2026",
    "Tested with Claude Pro in the desktop app",
  ],
  requirements: [
    { tool: "Claude", label: "Claude account" },
    { tool: "Google Slides", label: "Google Slides and Google Drive" },
    { label: "A presentation idea or a data file" },
  ],
  sections: [
    {
      id: "the-problem",
      title: "The problem",
      blocks: [
        {
          type: "text",
          text: "Building slides from scratch takes time. You have the idea and the data, but hours go into arranging pages.",
        },
        {
          type: "text",
          text: "AI takes care of that part, and then a new risk appears: the slides look neat, but nobody has checked the numbers and the presenter isn't ready for questions.",
        },
        {
          type: "text",
          text: "That is why this guide has two parts: making the slides, and preparing the person who will present them.",
        },
      ],
    },
    {
      id: "quick-start",
      title: "Quick start",
      blocks: [
        {
          type: "quick-start",
          intro:
            "Already comfortable with Claude and Google Slides? This is the short version. The details are below.",
          steps: [
            "In Claude, open Plugins, then connect Google Slides and Google Drive.",
            "Attach your data file in the chat, then send this prompt.",
            "Check every number on the slides, then ask Claude to test you with 5 questions.",
          ],
          prompt:
            "Create a presentation in Google Slides from the data I attached. The audience is [my business partner], and the goal is for them to [understand our sales over the last 3 months].\n\n10 slides at most, one point per slide, with the conclusion as the slide title. Use only numbers that are in the data. If anything is missing, ask me first.",
        },
      ],
    },
    {
      id: "how-to-set-it-up",
      title: "How to set it up",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Open the Plugins menu and search for Google Slides",
              text: 'Pick the one that says "By Google".',
              image: {
                src: cariGoogleSlides,
                alt: "Search results for Google Slides in the Plugins menu",
              },
            },
            {
              title: "Click Add",
              text: "The button is at the top right of the Google Slides page.",
              image: { src: klikAdd, alt: "The Google Slides page in Plugins with the Add button" },
            },
            {
              title: "Click Connect all",
              text: "Google Drive, Docs, Sheets, and Slides are connected in one go.",
              image: {
                src: klikConnectAll,
                alt: "The Connect Google Workspace window with the Connect all button",
              },
            },
            {
              title: "Choose your Google account",
              text: "Use the account that holds your presentation files, then follow the steps to the end.",
              image: { src: pilihAkunGoogle, alt: "Google's account chooser" },
            },
            {
              title: "Keep Google Drive connected",
              text: "Claude needs it to create new files. When I tried without Google Drive, Claude could only edit presentations that already existed.",
              image: {
                src: workspaceTerhubung,
                alt: "Google Drive, Docs, Sheets, and Slides all have a check mark",
              },
            },
            {
              title: "Set the permissions",
              text: "Open the Permissions tab, then choose Needs approval for Write/delete tools.",
              image: {
                src: aturIzin,
                alt: "The Permissions tab with Write/delete tools set to Needs approval",
              },
            },
            {
              title: "Use Manual mode",
              text: "The option is at the bottom right of the chat box. In Auto mode, Claude can start working right away. In Manual mode, Claude asks before it creates or changes a file.",
              image: {
                src: modeManual,
                alt: "The Permission mode options in the chat box, with Manual highlighted",
              },
            },
          ],
        },
      ],
    },
    {
      id: "how-to-use-it",
      title: "How to use it",
      blocks: [
        { type: "heading", text: "1. Decide on the audience and the goal" },
        {
          type: "text",
          text: "Before you ask for slides, answer two things: who is watching, and what they should understand or decide afterwards. The same data needs a different story for a business partner than for a new employee.",
        },
        { type: "heading", text: "2. Make the first draft" },
        {
          type: "text",
          text: "If you have data, attach the original file, then ask Claude to turn it into slides. Tell it who the audience is, what the goal is, and how many slides you want at most. Also ask it to use only numbers that are in the data. If you only have an idea, ask for an outline first, so you can correct the direction before it becomes slides.",
        },
        {
          type: "prompt",
          title: "Start from an idea",
          prompt:
            "I want to give a presentation about [topic] to [audience]. The goal is for them to [the result you want]. First write an outline of 10 slides at most, one point per slide. Create it in Google Slides only after I agree.",
        },
        {
          type: "screenshot",
          image: hasilSlide,
          alt: "A slide with charts of rising revenue and falling operating profit",
          caption:
            'An example in Indonesian, from made-up data for a coffee shop. The title is already the conclusion: "Revenue up 59% in two months, but operating profit down 47%".',
        },
        { type: "heading", text: "3. Check the content" },
        {
          type: "text",
          text: "Neat slides are not always correct. Open the original data and compare them one by one:",
        },
        {
          type: "list",
          items: [
            "Every number, percentage, and date matches the source.",
            "Names of people, products, and companies are spelled correctly.",
            "Every conclusion is really supported by the data.",
          ],
        },
        {
          type: "text",
          text: "This part is still your responsibility, because you are the one who will be asked.",
        },
        { type: "heading", text: "4. Practice answering questions" },
        {
          type: "text",
          text: "Ask Claude to be your most skeptical audience. Answer in your own words, without reading the slides.",
        },
        {
          type: "prompt",
          title: "Test your understanding",
          prompt:
            "I am going to present these slides to [my business partner]. Be a skeptical audience and give me the 5 hardest questions. Ask them one at a time, wait for my answer, then tell me which parts are still weak.",
        },
        {
          type: "screenshot",
          image: limaPertanyaan,
          alt: "Five hard questions from Claude about the slides",
          caption:
            "An example in Indonesian. Each question points to specific slides, so you know which part to study.",
        },
        {
          type: "text",
          text: "Any question you can't answer yet is something to find out first. The goal is to understand the content, not to memorize answers.",
        },
        { type: "heading", text: "5. Imagine the presentation failed" },
        {
          type: "text",
          text: "This technique is called premortem analysis. Assume the presentation is over and it failed, then look for the causes before it really happens.",
        },
        {
          type: "prompt",
          title: "Run a premortem",
          prompt:
            "Run a premortem analysis on this presentation. Imagine it is over and it failed: [the audience was confused and made no decision]. What are the 5 most likely causes, which slides are the problem, and what should I fix?",
        },
        {
          type: "screenshot",
          image: premortem,
          alt: "A list of possible causes of failure from Claude, each with a way to prevent it",
          caption:
            "An example in Indonesian. Each cause comes with the slide number and a way to prevent it.",
        },
        {
          type: "text",
          text: "Pick the one or two most likely causes and fix those. You don't have to do everything.",
        },
      ],
    },
    {
      id: "opportunities",
      title: "Opportunities for your business",
      blocks: [
        { type: "text", text: "The same approach works for other presentations in your business:" },
        {
          type: "list",
          items: [
            "Monthly reports for partners or investors.",
            "Proposals for potential clients.",
            "Training material for new employees.",
          ],
        },
        {
          type: "text",
          text: "Practice questions and premortems are useful outside presentations too, for example before you open a branch, raise prices, or run a big promo.",
        },
      ],
    },
    {
      id: "try-it-today",
      title: "Try it today",
      blocks: [
        {
          type: "text",
          text: "Take a presentation you have already made, attach it in Claude, then ask for the 5 hardest questions. Count how many you can answer right away.",
        },
      ],
    },
  ],
  updates: ["December 31, 2026: first version."],
  related: ["claude-google-sheets", "claude-gmail"],
};
