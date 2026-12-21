interface GuideStepProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** One stop on the line. Steps touch each other, so their left borders read as one line. */
export function GuideStep({ id, title, children }: GuideStepProps) {
  return (
    <section
      id={id}
      className="relative scroll-mt-6 border-l-3 border-line pt-16 pb-2 pl-8 first:pt-0 before:absolute before:top-[70px] before:-left-[13px] before:size-[23px] before:rounded-full before:bg-ink before:shadow-[0_0_0_5px_#fff] first:before:top-1.5 desk:pl-[52px]"
    >
      <h2 className="heading text-4xl leading-[1.1]">{title}</h2>
      {children}
    </section>
  );
}
