type ProgressBarProps = {
  value: number;
  max?: number;
  label?: string;
  tone?: "green" | "gold" | "blue" | "rose";
};

const tones = {
  green: "bg-[var(--accent-green-deep)]",
  gold: "bg-[var(--accent-orange)]",
  blue: "bg-[var(--accent-blue)]",
  rose: "bg-[var(--accent-clay)]",
};

export function ProgressBar({ value, max = 100, label, tone = "green" }: ProgressBarProps) {
  const percent = Math.min(Math.max(Math.round((value / max) * 100), 0), 100);

  return (
    <div className="min-w-0 space-y-2">
      {label ? (
        <div className="flex items-center justify-between gap-3 text-sm font-bold leading-5 text-[var(--text-main)]">
          <span className="min-w-0 break-words">{label}</span>
          <span className="shrink-0">{percent}%</span>
        </div>
      ) : null}
      <div className="h-4 overflow-hidden rounded-sm border-2 border-[var(--border-soft)] bg-[var(--progress-track)]">
        <div className={`progress-fill h-full origin-left ${tones[tone]}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
