"use client";

import { useState } from "react";
import type { Locale } from "@/lib/locale";
import type { Tool, cityCopy } from "../constants";
import { CityStage } from "./CityStage";
import { GuideCard } from "./GuideCard";
import { useDrive } from "./useDrive";

interface CityExplorerProps {
  locale: Locale;
  tools: Tool[];
  copy: (typeof cityCopy)["id"];
  initialIndex: number;
}

export function CityExplorer({ locale, tools, copy, initialIndex }: CityExplorerProps) {
  const [selected, setSelected] = useState(initialIndex);
  const { driveTo, ...drive } = useDrive(tools[initialIndex].roadIndex);

  // The bubbles and the arrows in the card both come through here, so the car always follows.
  const select = (index: number) => {
    if (index === selected || !tools[index]) return;
    driveTo(tools[index].roadIndex);
    setSelected(index);
  };

  return (
    <>
      <CityStage
        tools={tools}
        imageAlt={copy.imageAlt}
        selected={selected}
        drive={drive}
        onSelect={select}
      />
      <GuideCard
        locale={locale}
        tool={tools[selected]}
        copy={copy}
        onPrevious={selected > 0 ? () => select(selected - 1) : undefined}
        onNext={selected < tools.length - 1 ? () => select(selected + 1) : undefined}
      />
    </>
  );
}
