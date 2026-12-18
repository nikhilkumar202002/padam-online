type Props = { index: string; title: string; tone?: "dark" | "light"; className?: string };

/** "01 / Our Origins" — chapter label, with the brand stroke as a short rule. */
export function SectionLabel({ index, title, tone = "dark", className = "" }: Props) {
  return (
    <p
      className={`label flex items-center gap-4 ${tone === "light" ? "text-ivory/70" : "text-charcoal/70"} ${className}`}
    >
      <span className="tabular-nums">{index}</span>
      <svg aria-hidden="true" width="44" height="8" viewBox="0 0 44 8" className="shrink-0">
        <path d="M1 5.5C9 2 17 6.5 25 4s12-2 18 0" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span>{title}</span>
    </p>
  );
}
