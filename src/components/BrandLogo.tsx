export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className="shrink-0">
      <rect width="32" height="32" rx="6" fill="#1e73be" />
      <path d="M8 11l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 22h8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-tight">
        <span className="block text-[22px] font-bold text-ink tracking-[-0.01em]">TechOps Wire</span>
        <span className="block text-[12.5px] text-muted">Excel, Windows, Linux &amp; Cloud Tutorials</span>
      </span>
    </span>
  );
}
