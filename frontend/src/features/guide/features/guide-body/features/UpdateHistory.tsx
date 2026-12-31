interface UpdateHistoryProps {
  title: string;
  updates: string[];
}

export function UpdateHistory({ title, updates }: UpdateHistoryProps) {
  return (
    <section className="mt-12 rounded-[20px] bg-mist px-6 py-5">
      <h2 className="heading mb-1 text-[19px]">{title}</h2>
      {updates.map((update) => (
        <p key={update} className="text-base leading-[1.6]">
          {update}
        </p>
      ))}
    </section>
  );
}
