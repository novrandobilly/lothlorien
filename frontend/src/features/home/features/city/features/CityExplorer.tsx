"use client";

import { useState } from "react";
import type { Business, cityCopy } from "../constants";
import { CityStage } from "./CityStage";
import { GuideCard } from "./GuideCard";

interface CityExplorerProps {
  businesses: Business[];
  copy: (typeof cityCopy)["id"];
  initialIndex: number;
}

export function CityExplorer({ businesses, copy, initialIndex }: CityExplorerProps) {
  const [selected, setSelected] = useState(initialIndex);

  return (
    <>
      <CityStage
        businesses={businesses}
        copy={copy}
        selected={selected}
        onSelect={setSelected}
      />
      <GuideCard business={businesses[selected]} copy={copy} />
    </>
  );
}
