import type { journey } from "../constants";

interface JourneySectionProps {
  title: string;
  stops: (typeof journey)["id"];
}

export function JourneySection({ title, stops }: JourneySectionProps) {
  return (
    <section className="gutter grid gap-x-[72px] gap-y-9 bg-sun py-20 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <h2 className="heading text-[clamp(38px,4.4vw,60px)] leading-none">{title}</h2>
      <ol>
        {stops.map(({ period, place, role, text }) => (
          // The left borders touch, so together they read as one road.
          <li
            key={place}
            className="relative border-l-[5px] border-[#FFF3DF] pb-10 pl-9 before:absolute before:top-0.5 before:-left-[15px] before:size-[25px] before:rounded-full before:border-[3px] before:border-ink before:bg-white last:pb-0"
          >
            <p className="text-[17px] font-bold">{period}</p>
            <h3 className="heading mt-0.5 text-[30px] leading-[1.1]">{place}</h3>
            <p className="text-xl font-bold">{role}</p>
            <p className="mt-1.5 max-w-[32em] text-[19px] leading-normal">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
