"use client";

import { useState, type CSSProperties, type FocusEvent } from "react";
import Image from "next/image";
import cityImage from "@/assets/city/kota-siang.webp";
import type { Business } from "../constants";
import { BusinessBubble } from "./BusinessBubble";
import { Car } from "./Car";
import styles from "./city.module.css";
import type { Drive } from "./useDrive";

interface CityStageProps {
  businesses: Business[];
  imageAlt: string;
  selected: number;
  drive: Drive;
  onSelect: (index: number) => void;
}

export function CityStage({ businesses, imageAlt, selected, drive, onSelect }: CityStageProps) {
  const { layerRef, carRef, initialPose, duration } = drive;
  // Keyboard focus may land on a bubble outside the screen. The city then pans to it.
  const [focused, setFocused] = useState<number | null>(null);

  const select = (index: number) => {
    setFocused(null);
    onSelect(index);
  };

  const showFocused = (event: FocusEvent, index: number) => {
    if (event.target.matches(":focus-visible")) setFocused(index);
  };

  const trackStyle = {
    "--pin": businesses[focused ?? selected].pin[0],
    transitionDuration: `${focused === null ? duration : 500}ms`,
  } as CSSProperties;

  return (
    <div className={styles.stage}>
      <div className={styles.track} style={trackStyle}>
        <Image
          src={cityImage}
          alt={imageAlt}
          unoptimized
          preload
          draggable={false}
          className={`${styles.image} block size-full max-w-none`}
        />
        <Car layerRef={layerRef} carRef={carRef} initialPose={initialPose} />
        {businesses.map((business, index) => (
          <BusinessBubble
            key={business.id}
            business={business}
            selected={index === selected}
            onSelect={() => select(index)}
            onFocus={(event) => showFocused(event, index)}
            onBlur={() => setFocused(null)}
          />
        ))}
      </div>
    </div>
  );
}
