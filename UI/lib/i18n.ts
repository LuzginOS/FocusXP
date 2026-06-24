import type { Category, GoalStatus, RewardStatus, TaskStatus } from "./mockData";

export type Language = "en" | "ru";

export const translations = {
  en: {
    nav: { quests: "Quests", progress: "Progress", rewards: "Rewards", chat: "Chat", info: "Info", menu: "Menu", close: "Close" },
    hud: { level: "Level", todayXp: "Today XP", streak: "Streak", completed: "Completed", balanceXp: "Balance XP", daysShort: "d" },
    drawer: { language: "Language", scale: "Scale", interfaceScale: "Interface scale", theme: "Theme", light: "Light", dark: "Dark" },
    sidebar: { miniProfile: "Mini Profile", companion: "Companion", todaySummary: "Today Summary", farmRank: "Farm Rank", activeQuests: "Active quests", dailyGrade: "Daily Grade", energy: "Energy", focus: "Focus", mood: "Mood" },
    common: { complete: "Complete", completed: "Completed", addQuest: "Add quest", title: "Title", category: "Category", xp: "XP", cost: "Cost", currentBalance: "Current balance", requirements: "Requirements", progress: "Progress", send: "Send", openQuests: "Open Quests", openRewards: "Open Rewards", openChat: "Open Chat" },
    categories: { Study: "Study", Work: "Work", Health: "Health", Discipline: "Discipline", Recovery: "Recovery", Project: "Project" } satisfies Record<Category, string>,
    status: { pending: "pending", completed: "completed", locked: "locked", available: "available", claimed: "claimed", current: "current" } satisfies Record<TaskStatus | RewardStatus | GoalStatus, string>,
    home: {
      mainScene: "Main Scene",
      questPreview: "Quest Board Preview",
      progressFarm: "Progress Farm",
      subtitle: "A compact game screen for daily focus: grow fields, finish quests, and move toward your larger journey.",
      currentGoal: "Current Goal",
      quickActions: "Quick Actions",
      todayQuests: "Today Quests",
      sceneMetrics: { completed: "Completed", energy: "Energy", focus: "Focus" },
      zones: { Study: "Study Field", Project: "Project Barn", Health: "Health Grove", Recovery: "Recovery Pond" },
      dots: "Go to panel",
    },
    quests: { eyebrow: "Quest Board", title: "Quests", description: "Add focused quests, assign XP, and keep the board clean. This is still client-side state only.", formTitle: "Post a new quest", titlePlaceholder: "Finish math homework", listTitle: "Today on the board" },
    progress: { eyebrow: "Progress Map", title: "Progress", description: "Track XP, category balance, completed quests, and the route toward your long-term journey goal.", totalXp: "Total XP", currentLevel: "Current Level", weeklyProgress: "Weekly Progress", completedQuests: "Completed Quests", categoryBalance: "Category Balance", journeyGoal: "Journey Goal", longTermGoal: "Long-term Goal Progress", nextLevel: "XP to next level", weeklyGoal: "weekly goal" },
    rewards: { eyebrow: "Reward Shop", title: "Rewards", description: "Unlock cozy rewards, gear upgrades, and bigger milestones using earned XP.", bigRewards: "Big Rewards", treasureChest: "Treasure Chest", catalog: "Reward Catalog", rewardProgress: "Reward progress" },
    chat: { eyebrow: "AI Coach", title: "Chat", description: "A future planning companion for quests, balance checks, and weekly reflection.", inputPlaceholder: "Ask for a plan, a quest idea, or a balance check...", suggested: "Suggested actions", tips: "Coach Tips", mockReply: "Nice. For now this is a UI mock, but the coach would turn that into a quest plan.", suggestions: ["Plan my evening", "Balance my categories", "Suggest 3 quick quests"], tipItems: ["Keep quests small enough to finish today.", "Pair Study with Recovery to protect streaks.", "Use Project quests for visible weekly wins."] },
    info: { eyebrow: "About Focus XP", title: "How Focus XP Works", description: "Focus XP is a calm pixel-inspired productivity app. Home is the game screen; this page holds the product explanation.", sections: [
      { title: "What is Focus XP?", text: "A cozy productivity game where real daily effort grows a farm of progress." },
      { title: "How XP works", text: "Every quest gives XP. XP increases levels, unlocks rewards, and shows momentum across study, work, health, discipline, recovery, and projects." },
      { title: "What quests are", text: "Quests are small commitments for today: review notes, train, ship a feature, clean a workspace, or recover on purpose." },
      { title: "How rewards work", text: "Rewards are personal unlocks funded by earned XP. Some are small treats, others are long-term goals like gear or trips." },
      { title: "Companion and coach", text: "The companion gives the app a living game feel. The future coach can suggest plans and help balance weekly effort." },
      { title: "Long-term goals", text: "Journey goals turn big ambitions into milestones, so progress feels like moving across a map instead of staring at a list." },
      { title: "Future roadmap", text: "Planned features include persistent accounts, richer stats, AI coaching, custom rewards, seasonal events, and real goal tracking." },
    ] },
    companion: { name: "Sprout", mood: "Focused", speech: "Your focus field is watered. Pick one clear quest and keep the streak warm.", line: "Energy and focus are steady enough for a short sprint." },
    goal: { title: "Climb Everest", route: "Goal Island", progress: "Journey progress", milestones: ["Run 5 km", "Run 10 km", "Half marathon", "Marathon", "Mountain trek", "Everest base camp", "Summit"] },
  },
  ru: {
    nav: { quests: "Квесты", progress: "Прогресс", rewards: "Награды", chat: "Чат", info: "Инфо", menu: "Меню", close: "Закрыть" },
    hud: { level: "Уровень", todayXp: "XP сегодня", streak: "Серия", completed: "Выполнено", balanceXp: "Баланс XP", daysShort: "д" },
    drawer: { language: "Язык", scale: "Масштаб", interfaceScale: "Масштаб интерфейса", theme: "Тема", light: "Светлая", dark: "Тёмная" },
    sidebar: { miniProfile: "Мини-профиль", companion: "Компаньон", todaySummary: "Итог дня", farmRank: "Ранг фермы", activeQuests: "Активные квесты", dailyGrade: "Оценка дня", energy: "Энергия", focus: "Фокус", mood: "Настроение" },
    common: { complete: "Выполнить", completed: "Выполнено", addQuest: "Добавить квест", title: "Название", category: "Категория", xp: "XP", cost: "Цена", currentBalance: "Текущий баланс", requirements: "Требования", progress: "Прогресс", send: "Отправить", openQuests: "Открыть квесты", openRewards: "Открыть награды", openChat: "Открыть чат" },
    categories: { Study: "Учёба", Work: "Работа", Health: "Здоровье", Discipline: "Дисциплина", Recovery: "Восстановление", Project: "Проект" } satisfies Record<Category, string>,
    status: { pending: "в процессе", completed: "выполнено", locked: "закрыто", available: "доступно", claimed: "получено", current: "текущая" } satisfies Record<TaskStatus | RewardStatus | GoalStatus, string>,
    home: {
      mainScene: "Главная сцена",
      questPreview: "Превью доски квестов",
      progressFarm: "Ферма прогресса",
      subtitle: "Компактный игровой экран для фокуса: выращивай зоны, закрывай квесты и двигайся к большой цели.",
      currentGoal: "Текущая цель",
      quickActions: "Быстрые действия",
      todayQuests: "Квесты на сегодня",
      sceneMetrics: { completed: "Выполнено", energy: "Энергия", focus: "Фокус" },
      zones: { Study: "Поле учёбы", Project: "Сарай проектов", Health: "Роща здоровья", Recovery: "Пруд восстановления" },
      dots: "Перейти к панели",
    },
    quests: { eyebrow: "Доска квестов", title: "Квесты", description: "Добавляй сфокусированные квесты, назначай XP и держи доску чистой. Пока это только client-side state.", formTitle: "Добавить новый квест", titlePlaceholder: "Сделать домашку по математике", listTitle: "Сегодня на доске" },
    progress: { eyebrow: "Карта прогресса", title: "Прогресс", description: "Следи за XP, балансом категорий, выполненными квестами и маршрутом к большой цели.", totalXp: "Всего XP", currentLevel: "Текущий уровень", weeklyProgress: "Недельный прогресс", completedQuests: "Выполненные квесты", categoryBalance: "Баланс категорий", journeyGoal: "Большая цель", longTermGoal: "Долгосрочный прогресс", nextLevel: "XP до следующего уровня", weeklyGoal: "недельной цели" },
    rewards: { eyebrow: "Магазин наград", title: "Награды", description: "Открывай уютные награды, апгрейды и большие milestones за заработанный XP.", bigRewards: "Крупные награды", treasureChest: "Сундук", catalog: "Каталог наград", rewardProgress: "Прогресс награды" },
    chat: { eyebrow: "AI-наставник", title: "Чат", description: "Будущий помощник для планирования квестов, баланса недели и рефлексии.", inputPlaceholder: "Попроси план, идею квеста или проверку баланса...", suggested: "Быстрые идеи", tips: "Советы наставника", mockReply: "Отлично. Сейчас это UI-мок, но наставник превратил бы запрос в план квестов.", suggestions: ["Спланируй вечер", "Сбалансируй категории", "Предложи 3 быстрых квеста"], tipItems: ["Делай квесты достаточно маленькими, чтобы закончить сегодня.", "Сочетай учёбу с восстановлением, чтобы беречь серию.", "Используй проектные квесты для заметных недельных побед."] },
    info: { eyebrow: "О Focus XP", title: "Как работает Focus XP", description: "Focus XP — спокойное pixel-inspired приложение продуктивности. Home — игровой экран, а здесь описание продукта.", sections: [
      { title: "Что такое Focus XP?", text: "Уютная productivity game, где реальные ежедневные усилия выращивают ферму прогресса." },
      { title: "Как работает XP", text: "Каждый квест даёт XP. XP повышает уровень, открывает награды и показывает движение по учёбе, работе, здоровью, дисциплине, восстановлению и проектам." },
      { title: "Что такое квесты", text: "Квесты — маленькие обязательства на сегодня: повторить конспект, потренироваться, отправить фичу, убрать рабочее место или восстановиться осознанно." },
      { title: "Как работают награды", text: "Награды — личные unlocks за заработанный XP. Это могут быть маленькие радости или большие цели вроде техники и поездок." },
      { title: "Компаньон и наставник", text: "Компаньон делает приложение живым. Будущий наставник сможет предлагать планы и балансировать недельную нагрузку." },
      { title: "Большие цели", text: "Journey goals превращают амбиции в milestones, чтобы прогресс ощущался как движение по карте." },
      { title: "Будущий roadmap", text: "В планах аккаунты, расширенная статистика, AI-coach, кастомные награды, сезонные события и реальный трекинг целей." },
    ] },
    companion: { name: "Sprout", mood: "Сфокусирован", speech: "Поле фокуса полито. Выбери один понятный квест и держи серию тёплой.", line: "Энергии и фокуса хватает на короткий спринт." },
    goal: { title: "Восхождение на Эверест", route: "Остров цели", progress: "Прогресс маршрута", milestones: ["Пробежать 5 км", "Пробежать 10 км", "Полумарафон", "Марафон", "Горный поход", "Базовый лагерь Эвереста", "Вершина"] },
  },
} as const;

export function getTranslations(language: Language) {
  return translations[language];
}
