import Link from "next/link";

const VARIANTS = {
  ink: "bg-ink text-white hover:text-[#FFE2A6]",
  sun: "bg-sun text-ink",
};

interface PillLinkProps {
  href: string;
  variant?: keyof typeof VARIANTS;
  children: React.ReactNode;
}

export function PillLink({ href, variant = "ink", children }: PillLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-full px-7 py-4 text-[19px] font-extrabold transition-transform duration-[160ms] ease-out-soft active:scale-[.97] motion-reduce:transition-none ${VARIANTS[variant]}`}
    >
      {children}
    </Link>
  );
}
