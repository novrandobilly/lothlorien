import type { StaticImageData } from "next/image";
import type { GuideSlug } from "@/constants/guides";

export type GuideBlock =
  | { type: "text"; text: string }
  /** A smaller title inside a section. */
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  /** Numbered actions, each with a short explanation and a picture where it helps. */
  | { type: "steps"; items: GuideAction[] }
  /** For readers who already know the tools. Its section is a green card, folded at first. */
  | { type: "quick-start"; intro: string; steps: string[]; prompt: string }
  /** Without an image, the slot shows its placeholder label. */
  | {
      type: "screenshot";
      image?: StaticImageData;
      alt: string;
      caption: string;
    }
  | { type: "prompt"; title: string; prompt: string };

export interface GuideAction {
  title: string;
  text: string;
  image?: { src: StaticImageData; alt: string };
}

export interface GuideSection {
  id: string;
  title: string;
  blocks: GuideBlock[];
}

/** The text of one guide. Its name, summary and picture are in constants/guides.ts. */
export interface GuideContent {
  lead: string;
  meta: string[];
  requirements: { tool?: string; label: string }[];
  sections: GuideSection[];
  updates: string[];
  /** Three at most. */
  related: GuideSlug[];
}
