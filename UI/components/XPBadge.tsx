type XPBadgeProps = {
  xp: number;
};

export function XPBadge({ xp }: XPBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full bg-xp-100 px-3 py-1 text-sm font-semibold text-xp-700 ring-1 ring-xp-400/40">
      +{xp} XP
    </span>
  );
}
