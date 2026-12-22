"use client";

import { useState } from "react";
import type { Business, cityCopy } from "../constants";
import { CityStage } from "./CityStage";
import { GuideCard } from "./GuideCard";
import { useDrive } from "./useDrive";

interface CityExplorerProps {
  businesses: Business[];
  copy: (typeof cityCopy)["id"];
  initialIndex: number;
}

export function CityExplorer({ businesses, copy, initialIndex }: CityExplorerProps) {
  const [selected, setSelected] = useState(initialIndex);
  const { driveTo, ...drive } = useDrive(businesses[initialIndex].roadIndex);

  // The bubbles and the arrows in the card both come through here, so the car always follows.
  const select = (index: number) => {
    if (index === selected || !businesses[index]) return;
    driveTo(businesses[index].roadIndex);
    setSelected(index);
  };

  return (
    <>
      <CityStage
        businesses={businesses}
        imageAlt={copy.imageAlt}
        selected={selected}
        drive={drive}
        onSelect={select}
      />
      <GuideCard
        business={businesses[selected]}
        copy={copy}
        onPrevious={selected > 0 ? () => select(selected - 1) : undefined}
        onNext={selected < businesses.length - 1 ? () => select(selected + 1) : undefined}
      />
    </>
  );
}
