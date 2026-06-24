type PixelStatCardProps = {
  label: string;
  value: string | number;
  detail?: string;
  tone?: "leaf" | "gold" | "sky" | "soil";
};

const tones = {
  leaf: "bg-[var(--accent-green)]/25 text-[var(--text-main)] border-[var(--accent-green-deep)]/40",
  gold: "bg-[var(--bg-elevated)] text-[var(--text-main)] border-[var(--border-main)]",
  sky: "bg-[var(--accent-blue)]/25 text-[var(--text-main)] border-[var(--border-soft)]",
  soil: "bg-[var(--accent-clay)]/25 text-[var(--text-main)] border-[var(--border-soft)]",
};

export function PixelStatCard({ label, value, detail, tone = "leaf" }: PixelStatCardProps) {
  return (
    <div className={`min-w-0 rounded-lg border-2 p-4 shadow-pixel-sm ${tones[tone]}`}>
      <p className="break-words text-xs font-black uppercase leading-5 tracking-[0.14em] opacity-70">{label}</p>
      <p className="mt-2 break-words text-2xl font-black leading-tight">{value}</p>
      {detail ? <p className="mt-1 break-words text-sm font-semibold leading-5 opacity-70">{detail}</p> : null}
    </div>
  );
}
