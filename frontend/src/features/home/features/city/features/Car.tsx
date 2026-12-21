import type { RefObject } from "react";
import Image from "next/image";
import carImage from "@/assets/city/mobil.webp";
import { CAR_WIDTH, type CarPose } from "../constants";

interface CarProps {
  layerRef: RefObject<HTMLDivElement | null>;
  carRef: RefObject<HTMLImageElement | null>;
  initialPose: CarPose;
}

export function Car({ layerRef, carRef, initialPose }: CarProps) {
  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 z-1"
      style={{ transform: initialPose.layer }}
    >
      <Image
        ref={carRef}
        src={carImage}
        alt=""
        unoptimized
        loading="eager"
        className="block h-auto max-w-none"
        style={{ width: CAR_WIDTH, transform: initialPose.car }}
      />
    </div>
  );
}
