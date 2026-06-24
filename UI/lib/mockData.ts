export type Category = "Study" | "Work" | "Health" | "Discipline" | "Recovery" | "Project";
export type TaskStatus = "pending" | "completed";
export type RewardStatus = "locked" | "available" | "claimed";
export type GoalStatus = "completed" | "current" | "locked";

export type DailyTask = {
  id: number;
  title: string;
  category: Category;
  xp: number;
  status: TaskStatus;
};

export type CategoryStat = {
  category: Category;
  xp: number;
  maxXp: number;
};

export type Reward = {
  id: number;
  title: string;
  description: string;
  costXp: number;
  status: RewardStatus;
  tag: Category | "Lifestyle" | "Gear" | "Travel";
};

export type GoalMilestone = {
  id: number;
  title: string;
  status: GoalStatus;
};

export type ChatMessage = {
  id: number;
  sender: "user" | "coach";
  text: string;
};

export const categories: Category[] = ["Study", "Work", "Health", "Discipline", "Recovery", "Project"];

export const tasks: DailyTask[] = [
  { id: 1, title: "Finish 45 minutes of focused study", category: "Study", xp: 120, status: "completed" },
  { id: 2, title: "Review notes from yesterday", category: "Study", xp: 80, status: "pending" },
  { id: 3, title: "Ship one small project improvement", category: "Project", xp: 150, status: "pending" },
  { id: 4, title: "Walk or stretch for 20 minutes", category: "Health", xp: 70, status: "completed" },
  { id: 5, title: "Clean workspace before evening", category: "Discipline", xp: 60, status: "pending" },
  { id: 6, title: "Sleep wind-down without phone", category: "Recovery", xp: 90, status: "pending" },
];

export const categoryStats: CategoryStat[] = [
  { category: "Study", xp: 780, maxXp: 1000 },
  { category: "Work", xp: 420, maxXp: 700 },
  { category: "Health", xp: 360, maxXp: 600 },
  { category: "Discipline", xp: 510, maxXp: 800 },
  { category: "Recovery", xp: 290, maxXp: 500 },
  { category: "Project", xp: 640, maxXp: 900 },
];

export const stats = {
  todayXp: 190,
  totalXp: 2740,
  currentStreak: 9,
  dailyGrade: "A-",
  energy: 72,
  focus: 64,
  weeklyXp: [220, 340, 180, 420, 310, 190, 260],
  weeklyGoal: 2500,
};

export const companion = {
  name: "Sprout",
  mood: "Focused",
  status: "Watered the idea garden and is ready for one more quest.",
};

export const currentGoal = {
  title: "Climb Everest",
  description: "Turn training, discipline, study, and project work into a long-term adventure route.",
  progress: 43,
};

export const journeyMilestones: GoalMilestone[] = [
  { id: 1, title: "Run 5 km", status: "completed" },
  { id: 2, title: "Run 10 km", status: "completed" },
  { id: 3, title: "Half marathon", status: "current" },
  { id: 4, title: "Marathon", status: "locked" },
  { id: 5, title: "Mountain trek", status: "locked" },
  { id: 6, title: "Everest base camp", status: "locked" },
  { id: 7, title: "Everest summit", status: "locked" },
];

export const rewards: Reward[] = [
  {
    id: 1,
    title: "Buy a new book",
    description: "Claim a fresh book after a solid study streak.",
    costXp: 500,
    status: "claimed",
    tag: "Study",
  },
  {
    id: 2,
    title: "Cafe evening",
    description: "A cozy evening reset after completing weekly quests.",
    costXp: 1200,
    status: "available",
    tag: "Lifestyle",
  },
  {
    id: 3,
    title: "New headphones",
    description: "Upgrade the focus setup for deep work sessions.",
    costXp: 2500,
    status: "available",
    tag: "Gear",
  },
  {
    id: 4,
    title: "Laptop fund",
    description: "Long-term saving reward for project milestones.",
    costXp: 6000,
    status: "locked",
    tag: "Project",
  },
  {
    id: 5,
    title: "Weekend trip",
    description: "A larger recovery reward for a completed quest season.",
    costXp: 8000,
    status: "locked",
    tag: "Travel",
  },
  {
    id: 6,
    title: "Custom reward",
    description: "Reserve a personal unlock for something meaningful.",
    costXp: 1500,
    status: "available",
    tag: "Lifestyle",
  },
];

export const bigReward = {
  title: "Buy a Laptop",
  description: "A major unlock for project work, study, and creative output.",
  costXp: 12000,
  progress: 38,
  requirements: ["Project level 6", "Study balance 70%", "30-day streak"],
};

export const chatMessages: ChatMessage[] = [
  { id: 1, sender: "user", text: "Help me plan a balanced evening." },
  { id: 2, sender: "coach", text: "Start with one Study quest, then add a short Health quest so your weekly balance does not tilt too hard." },
  { id: 3, sender: "coach", text: "Your Project category is growing nicely. Keep the next task small enough to finish today." },
];
