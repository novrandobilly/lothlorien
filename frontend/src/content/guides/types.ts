import type { StaticImageData } from "next/image";

export type GuideBlock =
  | { type: "text"; text: string }
  /** The peach box for readers who already know the tools. */
  | { type: "quick-start"; intro: string; steps: string[]; prompt: string }
  /** Without an image, the slot shows its placeholder label. */
  | { type: "screenshot"; image?: StaticImageData; alt: string; caption: string }
  | { type: "prompt"; title: string; prompt: string };

export interface GuideSection {
  id: string;
  title: string;
  blocks: GuideBlock[];
}

export interface RelatedGuide {
  name: string;
  text: string;
  status: string;
  image: StaticImageData;
}

export interface Guide {
  slug: string;
  /** "Claude + Gmail". Icons follow from the name. */
  name: string;
  subtitle: string;
  lead: string;
  meta: string[];
  image: { src: StaticImageData; alt: string };
  requirements: { tool?: string; label: string }[];
  sections: GuideSection[];
  updates: string[];
  /** Three at most. */
  related: RelatedGuide[];
}
