import type { DailyTask } from "./mockData";

export function countCompletedTasks(tasks: DailyTask[]): number {
  return tasks.filter((task) => task.status === "completed").length;
}

export function calculateTotalTaskXp(tasks: DailyTask[]): number {
  return tasks.reduce((total, task) => total + task.xp, 0);
}

export function calculateCompletedXp(tasks: DailyTask[]): number {
  return tasks
    .filter((task) => task.status === "completed")
    .reduce((total, task) => total + task.xp, 0);
}
