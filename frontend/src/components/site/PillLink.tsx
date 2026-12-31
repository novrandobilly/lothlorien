import Link from "next/link";

const VARIANTS = {
  ink: "bg-ink text-white hover:text-[#FFE2A6]",
  sun: "bg-sun text-ink",
};

const SIZES = {
  regular: "px-7 py-4 text-[19px]",
  small: "px-5 py-2.5 text-[17px]",
};

interface PillLinkProps {
  href: string;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  children: React.ReactNode;
}

export function PillLink({ href, variant = "ink", size = "regular", children }: PillLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-full font-extrabold transition-transform duration-[160ms] ease-out-soft active:scale-[.97] motion-reduce:transition-none ${SIZES[size]} ${VARIANTS[variant]}`}
    >
      {children}
    </Link>
  );
}
