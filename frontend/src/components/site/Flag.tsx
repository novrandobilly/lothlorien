import type { Locale } from "@/lib/locale";

const SHAPES: Record<Locale, React.ReactNode> = {
  id: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#d8232a" d="M0 0h60v20H0z" />
    </>
  ),
  en: (
    <>
      <path fill="#1f3a7a" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#d8232a" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#d8232a" strokeWidth="7.5" d="M30 0v40M0 20h60" />
    </>
  ),
};

export function Flag({ locale }: { locale: Locale }) {
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden
      className="block h-[15px] w-[22px] rounded-[3px] shadow-[0_0_0_1px_rgb(31_66_73/.2)]"
    >
      {SHAPES[locale]}
    </svg>
  );
}
