interface RoleListProps {
  title: string;
  items: string[];
}

export function RoleList({ title, items }: RoleListProps) {
  return (
    <div>
      <h3 className="text-2xl font-semibold">{title}</h3>
      <ul className="mt-4 border-b border-(--line)">
        {items.map((item) => (
          <li key={item} className="flex min-h-18 items-center border-t border-(--line) py-3 text-lg leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
