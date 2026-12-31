import bukaPlugins from "@/assets/guides/claude-gmail/1-buka-plugins.webp";
import cariGmail from "@/assets/guides/claude-gmail/2-cari-gmail.webp";
import klikConnect from "@/assets/guides/claude-gmail/3-klik-connect.webp";
import pilihAkun from "@/assets/guides/claude-gmail/4-pilih-akun-google.webp";
import bukaPermissions from "@/assets/guides/claude-gmail/5-buka-permissions.webp";
import aturIzin from "@/assets/guides/claude-gmail/6-atur-izin.webp";
import jadwalMingguan from "@/assets/guides/claude-gmail/jadwal-mingguan.webp";
import type { GuideContent } from "../../../constants";

// [square brackets] in a prompt are for the reader to fill in.
export const en: GuideContent = {
  lead: "Let Claude read your inbox first. You just look at what needs action, what can wait, and what can go.",
  meta: [
    "Written by Envien",
    "Updated December 31, 2026",
    "Tested with Claude Pro in the desktop app",
  ],
  requirements: [
    { tool: "Claude", label: "Claude Pro account" },
    { tool: "Gmail", label: "Gmail account" },
    { label: "Setup time: ~3 minutes" },
  ],
  sections: [
    {
      id: "the-problem",
      title: "The problem",
      blocks: [
        {
          type: "text",
          text: "Important emails rarely get lost. They usually just get buried under promos, notifications, and newsletters you signed up for long ago.",
        },
        {
          type: "text",
          text: "For a business, what gets buried could be a question from a potential client, a bill that is almost due, or a security alert. Checking emails one by one takes time, so it keeps getting put off.",
        },
        {
          type: "text",
          text: "In this guide the split is clear: Claude reads and sorts, you decide.",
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
            "Already comfortable with Claude and Gmail? This is the short version. The details are below.",
          steps: [
            "In Claude, open Plugins, search for Gmail, then click Connect.",
            "In Permissions, allow Read-only tools and block Write/delete tools.",
            "Send this prompt in a new chat.",
          ],
          prompt:
            "Check my emails from the last 7 days. What needs action, has a deadline, or looks suspicious? Ignore promos. Don't reply to or change anything.",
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
              title: "Open the Plugins menu",
              text: "It is in the left sidebar of the Claude app. This is where you connect Claude to other apps.",
              image: {
                src: bukaPlugins,
                alt: "The Plugins menu in the left sidebar of the Claude app",
              },
            },
            {
              title: "Search for Gmail",
              text: 'Type "gmail" in the search box, then pick the one that says "By Google".',
              image: {
                src: cariGmail,
                alt: "Search results for Gmail on the Plugins page, with Gmail by Google at the top",
              },
            },
            {
              title: "Click Connect",
              text: "The button is at the top right. On some accounts it says Add.",
              image: {
                src: klikConnect,
                alt: "The Connect button at the top right of the Gmail plugin page",
              },
            },
            {
              title: "Choose your Google account and allow access",
              text: "Pick the Gmail account you want to connect. Google shows the access Claude is asking for. Read it first, then continue.",
              image: { src: pilihAkun, alt: "Google's account chooser for Claude for Gmail" },
            },
            {
              title: "Open the Permissions tab",
              text: 'Once you see "Connected to Gmail", your Gmail is connected. Before you use it, set the limits.',
              image: {
                src: bukaPermissions,
                alt: "Gmail is connected, and the Permissions tab is next to Overview",
              },
            },
            {
              title: "Set what Claude can read and write",
              text: "Choose Always allow for Read-only tools, so Claude can search and read emails. Choose Blocked for Write/delete tools, so Claude cannot send or delete anything.",
              image: {
                src: aturIzin,
                alt: "Gmail's Permissions tab: Read-only tools set to Always allow and Write/delete tools to Blocked, with the permission menu open",
              },
            },
          ],
        },
        {
          type: "text",
          text: "Start with the least access. If you need more later, you can open permissions one at a time.",
        },
      ],
    },
    {
      id: "how-to-use-it",
      title: "How to use it",
      blocks: [
        { type: "heading", text: "1. Ask what needs your attention" },
        {
          type: "text",
          text: 'A clear question gets a useful answer. "Summarize my emails" is too broad. Say which period, what to look for, and what to ignore. For example, ask Claude to check the past week, look for emails that need action or have a deadline, and ignore promos.',
        },
        { type: "text", text: "Not sure where to begin? Ask Claude for options." },
        {
          type: "prompt",
          title: "Find ways to use it",
          prompt:
            "You are connected to my Gmail. What can you help with to make my work more efficient? Give me 5 ideas, starting with the easiest to try.",
        },
        { type: "heading", text: "2. Turn it into a Monday report" },
        {
          type: "text",
          text: "Once a prompt proves useful, schedule it. Every Monday morning you read a report instead of facing the whole inbox.",
        },
        {
          type: "prompt",
          title: "Weekly email report",
          prompt:
            "Create a schedule for every Monday at 9 am. Read my emails from the past 7 days, then sort them into three groups: important, normal, and can be deleted. Put the important ones at the top, with the sender, a short summary, and the deadline if there is one. Don't change or delete anything.",
        },
        {
          type: "screenshot",
          image: jadwalMingguan,
          alt: "A weekly email summary schedule in Claude, repeating every Monday",
          caption:
            "Check the day, time, and instructions. This example, in Indonesian, starts at 8:37 so the report is ready around 9.",
        },
        { type: "heading", text: "3. Teach it your criteria" },
        {
          type: "text",
          text: "Claude doesn't know yet who your biggest client is. In the first few weeks, some emails will land in the wrong group. Correct them right away, and ask Claude to save the rules in the schedule.",
        },
        {
          type: "prompt",
          title: "Correct the groups",
          prompt:
            "Emails from [client name] are always important. Emails from [vendor name] are normal. Newsletters from [sender name] can be deleted. Add these rules to the instructions of the Monday schedule.",
        },
        { type: "heading", text: "4. Add access slowly" },
        {
          type: "text",
          text: "When the sorting is consistent, open Permissions again. Under Write/delete tools, pick the tool you need and change it from Blocked to Always ask. Claude can then help clean up emails, but it always asks first. Needs approval only applies in Manual mode. In Auto mode, Claude can still act without asking.",
        },
        {
          type: "text",
          text: "Hold off on Always allow for Write/delete tools. One important email deleted costs more than a few approval clicks.",
        },
      ],
    },
    {
      id: "opportunities",
      title: "Opportunities for your business",
      blocks: [
        {
          type: "text",
          text: "Read, sort, then report. The same pattern works for other jobs that arrive by email:",
        },
        {
          type: "list",
          items: [
            "Find potential clients who asked something and never got a reply.",
            "List bills that are almost due.",
            "Find the last agreement with a vendor in old emails.",
          ],
        },
        {
          type: "text",
          text: "If most of your orders come through WhatsApp, start with your sales data instead. The Claude + Google Sheets guide shows how.",
        },
      ],
    },
    {
      id: "try-it-today",
      title: "Try it today",
      blocks: [
        {
          type: "text",
          text: "Connect Gmail, block Write/delete tools, then ask Claude which emails need action this week. See if there is one you missed.",
        },
      ],
    },
  ],
  updates: ["December 31, 2026: first version."],
  related: ["claude-google-sheets", "claude-google-slides"],
};
