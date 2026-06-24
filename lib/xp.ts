export function calculateLevel(totalXp: number): number {
  return Math.floor(totalXp / 500) + 1;
}

export function getXpForNextLevel(totalXp: number): number {
  const nextLevelStart = Math.floor(totalXp / 500) * 500 + 500;
  return nextLevelStart - totalXp;
}
