import Image from "next/image";
import carImage from "@/assets/city/mobil.webp";
import { Road } from "@/components/site/Road";

interface StepsRoadProps {
  stops: number;
}

/** The road of the city, with a numbered stop above every step. Decoration only. */
export function StepsRoad({ stops }: StepsRoadProps) {
  return (
    <div aria-hidden className="relative mb-7 hidden h-11 desk:block">
      {/* As wide as the screen, past the gutters of the section. */}
      <Road className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2" />
      <div className="relative grid h-full grid-cols-3 gap-x-[52px]">
        {Array.from({ length: stops }, (_, index) => (
          <span
            key={index}
            className="heading grid size-14 -translate-y-1.5 place-items-center rounded-full border-[3px] border-ink bg-white text-[26px]"
          >
            {index + 1}
          </span>
        ))}
      </div>
      <Image
        src={carImage}
        alt=""
        unoptimized
        className="absolute right-0 bottom-1 h-auto w-[132px]"
      />
    </div>
  );
}
