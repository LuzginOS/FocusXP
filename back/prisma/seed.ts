import { PrismaClient, QuestCategory } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@focusxp.local" },
    update: { name: "Demo Farmer" },
    create: {
      email: "demo@focusxp.local",
      name: "Demo Farmer",
    },
  })

  const quests = [
    { title: "Read 20 pages", category: QuestCategory.STUDY, xp: 25 },
    { title: "Work on Focus XP", category: QuestCategory.PROJECT, xp: 50 },
    { title: "30 min workout", category: QuestCategory.HEALTH, xp: 35 },
    { title: "Sleep before midnight", category: QuestCategory.RECOVERY, xp: 20 },
  ]

  for (const quest of quests) {
    await prisma.quest.upsert({
      where: {
        userId_title: {
          userId: user.id,
          title: quest.title,
        },
      },
      update: quest,
      create: {
        ...quest,
        userId: user.id,
      },
    })
  }

  const rewards = [
    { title: "Coffee break", costXp: 50, category: "comfort" },
    { title: "Movie evening", costXp: 150, category: "rest" },
    { title: "Buy a laptop", costXp: 5000, category: "gear" },
  ]

  for (const reward of rewards) {
    await prisma.reward.upsert({
      where: { title: reward.title },
      update: reward,
      create: reward,
    })
  }

  const goal = await prisma.goal.upsert({
    where: {
      userId_title: {
        userId: user.id,
        title: "Climb Everest",
      },
    },
    update: {
      title: "Climb Everest",
      description: "Build endurance step by step.",
    },
    create: {
      userId: user.id,
      title: "Climb Everest",
      description: "Build endurance step by step.",
    },
  })

  const milestones = [
    "Run 5 km",
    "Run 10 km",
    "Half marathon",
    "Marathon",
    "Mountain trek",
    "Everest base camp",
    "Summit",
  ]

  for (const [index, title] of milestones.entries()) {
    await prisma.goalMilestone.upsert({
      where: {
        goalId_order: {
          goalId: goal.id,
          order: index + 1,
        },
      },
      update: {
        title,
        status: index === 0 ? "CURRENT" : "LOCKED",
      },
      create: {
        goalId: goal.id,
        title,
        order: index + 1,
        status: index === 0 ? "CURRENT" : "LOCKED",
      },
    })
  }
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
