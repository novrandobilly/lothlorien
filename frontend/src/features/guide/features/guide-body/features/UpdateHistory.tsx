interface UpdateHistoryProps {
  title: string;
  updates: string[];
}

export function UpdateHistory({ title, updates }: UpdateHistoryProps) {
  return (
    <section className="mt-[72px] rounded-[20px] bg-mist px-7 py-6">
      <h2 className="heading mb-2 text-[22px]">{title}</h2>
      {updates.map((update) => (
        <p key={update} className="text-lg leading-[1.6]">
          {update}
        </p>
      ))}
    </section>
  );
}
