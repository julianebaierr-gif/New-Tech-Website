export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-1.5 ${className}`}>
      <span className="font-serif text-[26px] sm:text-[30px] font-bold tracking-tight text-ink leading-none">
        TechOps<span className="text-rust">.</span>Wire
      </span>
    </span>
  );
}
