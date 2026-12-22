/** A straight piece of the road through the city. The caller gives it its size. */
export function Road({ className }: { className: string }) {
  return (
    <div aria-hidden className={`${className} border-y-[5px] border-[#FFF3DF] bg-[#8BA8A3]`}>
      <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#FFF3DF_0_26px,transparent_26px_54px)]" />
    </div>
  );
}
