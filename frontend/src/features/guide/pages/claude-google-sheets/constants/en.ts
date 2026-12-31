import cariGoogleSheets from "@/assets/guides/claude-google-sheets/1-cari-google-sheets.webp";
import klikAdd from "@/assets/guides/claude-google-sheets/2-klik-add.webp";
import klikConnectAll from "@/assets/guides/claude-google-sheets/3-klik-connect-all.webp";
import draftPesan from "@/assets/guides/claude-google-sheets/draft-pesan.webp";
import pelangganBerhentiBeli from "@/assets/guides/claude-google-sheets/pelanggan-berhenti-beli.webp";
import sheetSebelum from "@/assets/guides/claude-google-sheets/sheet-sebelum.webp";
import sheetSesudah from "@/assets/guides/claude-google-sheets/sheet-sesudah.webp";
import modeManual from "@/assets/guides/google-workspace/mode-manual.webp";
import workspaceTerhubung from "@/assets/guides/google-workspace/workspace-terhubung.webp";
import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const en: GuideContent = {
  lead: "Turn messy sales records into data you can ask questions about. From there you can find out which customers have quietly stopped buying.",
  meta: [
    "Written by Envien",
    "Updated December 31, 2026",
    "Tested with Claude Pro in the desktop app",
  ],
  requirements: [
    { tool: "Claude", label: "Claude Pro account" },
    { tool: "Google Sheets", label: "Google Sheets and Google Drive" },
    { label: "One sales data file" },
  ],
  sections: [
    {
      id: "the-problem",
      title: "The problem",
      blocks: [
        {
          type: "text",
          text: 'Many businesses already have data. The trouble is that several people recorded it in different ways: the dates "1/7/2026" and "1 Jul 2026", the prices "22rb" (short for 22 thousand) and "Rp 22.000", WhatsApp numbers with and without a country code.',
        },
        {
          type: "text",
          text: 'As a result, one customer can be recorded as two people, and a simple question like "who hasn\'t bought in a while?" becomes hard to answer.',
        },
        {
          type: "text",
          text: "The example in this guide uses made-up data in Indonesian from Warung Kumis, a cat supply store with 169 transactions and 30 customers.",
        },
        {
          type: "screenshot",
          image: sheetSebelum,
          alt: "The sales data before it was cleaned up",
          caption: "The formats of dates, WhatsApp numbers, and totals are all mixed up.",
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
            "Already comfortable with Claude and Google Sheets? This is the short version. The details are below.",
          steps: [
            "In Claude, open Plugins, then connect Google Sheets and Google Drive.",
            "Switch the chat to Manual mode, so Claude asks before it creates or changes a file.",
            "Send this prompt. Adjust the file name and the columns.",
          ],
          prompt:
            'Open the file "[file name]" in my Google Drive and study it. Create a new file with a clean version, and don\'t change the original.\n\nUse one format each for the date, price, and WhatsApp number columns. Flag customers who share a WhatsApp number but have different names. At the end, list any doubtful data so I can check it.',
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
              title: "Open the Plugins menu and search for Google Sheets",
              text: 'Pick the one that says "By Google".',
              image: {
                src: cariGoogleSheets,
                alt: "Search results for Google Sheets in the Plugins menu",
              },
            },
            {
              title: "Click Add",
              text: "The button is at the top right of the Google Sheets page.",
              image: { src: klikAdd, alt: "The Google Sheets page in Plugins with the Add button" },
            },
            {
              title: "Click Connect all",
              text: "Google Drive, Docs, Sheets, and Slides are connected in one go. After that, choose your Google account.",
              image: {
                src: klikConnectAll,
                alt: "The Connect Google Workspace window with the Connect all button",
              },
            },
            {
              title: "Keep Google Drive connected",
              text: "Claude uses Google Drive to find files and create new ones.",
              image: {
                src: workspaceTerhubung,
                alt: "Google Drive, Docs, Sheets, and Slides all have a check mark",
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
        { type: "heading", text: "1. Clean up the data" },
        {
          type: "text",
          text: "Ask Claude to make a clean version of your sales file. Use your own words, as long as these points come across:",
        },
        {
          type: "list",
          items: [
            "The result goes into a new file, and the original stays unchanged.",
            "Dates, prices, and WhatsApp numbers each follow one format.",
            "Customers who share a WhatsApp number but have different names are flagged.",
            "Doubtful data goes into a separate list, instead of being quietly guessed.",
          ],
        },
        {
          type: "text",
          text: 'In the Warung Kumis data, Claude found that "Bu Ratna" and "Ratna Wulandari" use the same WhatsApp number. One order was also probably recorded twice.',
        },
        {
          type: "screenshot",
          image: sheetSesudah,
          alt: "The sales data after it was cleaned up",
          caption: "Every column now has one format. The highlighted names need another look.",
        },
        {
          type: "text",
          text: "Check the doubtful list before you go on. Claude can spot what looks odd, but you know what really happened.",
        },
        { type: "heading", text: "2. Ask who stopped buying" },
        {
          type: "text",
          text: "Once the data is clean, you can ask about it in everyday language.",
        },
        {
          type: "prompt",
          title: "Find customers who stopped buying",
          prompt:
            "From the clean sales data, find customers who used to buy regularly but haven't come back for more than a month. Show how often they usually buy, when they last bought, their total spending, and the product they buy most. Sort by total spending, highest first.",
        },
        {
          type: "text",
          text: "The result for Warung Kumis: 8 of 30 customers had stopped buying. One of them used to buy every 3 weeks but hadn't come back for 88 days. That customer's total spending was Rp4.1 million, almost half of what those 8 people spent together.",
        },
        {
          type: "screenshot",
          image: pelangganBerhentiBeli,
          alt: "A table of customers who stopped buying, sorted by total spending from the highest",
          caption: "Start with the top row: the highest total spending, and a long time away.",
        },
        {
          type: "text",
          text: "You can use a list like this right away. You know who to contact first, and which product to offer.",
        },
        { type: "heading", text: "3. Schedule it every week" },
        {
          type: "text",
          text: "Customers who stop buying won't tell you. So let Claude check regularly, and prepare the draft messages too.",
        },
        {
          type: "prompt",
          title: "Weekly customer report",
          prompt:
            "Create a schedule for every Tuesday at 9 am. Read the clean sales file, then find customers who haven't bought for more than a month.\n\nShow their name, WhatsApp number, usual product, and a draft message for each one. Write [ADD PROMO] where the offer goes, I will fill it in myself. Don't send messages to anyone.",
        },
        {
          type: "screenshot",
          image: draftPesan,
          alt: "Draft WhatsApp messages for each customer",
          caption:
            "The promo part, [ISI PROMO DI SINI] in this example, is left empty on purpose so you can fill it in.",
        },
        {
          type: "text",
          text: "The clean file is a copy, so record new transactions there too. Otherwise the report will read old data.",
        },
        {
          type: "text",
          text: "Read every message again before you send it, and only contact customers when the offer is really useful to them.",
        },
      ],
    },
    {
      id: "opportunities",
      title: "Opportunities for your business",
      blocks: [
        {
          type: "text",
          text: "Clean up, ask, then schedule. The same order works for other data:",
        },
        {
          type: "list",
          items: [
            "Stock that is running low or hasn't moved in a while.",
            "Customer invoices that haven't been paid.",
            "Service schedules or repeat visits.",
          ],
        },
      ],
    },
    {
      id: "try-it-today",
      title: "Try it today",
      blocks: [
        {
          type: "text",
          text: "Pick your messiest sales file. Ask Claude to make a clean version, then ask who hasn't bought for a month. There is probably a name you recognize.",
        },
      ],
    },
  ],
  updates: ["December 31, 2026: first version."],
  related: ["claude-google-slides", "claude-gmail"],
};
