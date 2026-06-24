"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getTranslations, type Language, translations } from "@/lib/i18n";
import { stats, tasks as initialTasks, type Category, type DailyTask } from "@/lib/mockData";
import { countCompletedTasks } from "@/lib/stats";

type Scale = number;
type Theme = "light" | "dark";

type AppContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  scale: Scale;
  setScale: (scale: Scale) => void;
  increaseScale: () => void;
  decreaseScale: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (typeof translations)[Language];
  quests: DailyTask[];
  addQuest: (title: string, category: Category, xp: number) => void;
  completeQuest: (questId: number) => void;
  completedCount: number;
  todayXp: number;
  balanceXp: number;
};

const AppContext = createContext<AppContextValue | null>(null);
const MIN_SCALE = 50;
const MAX_SCALE = 150;
const STEP = 5;
const DEFAULT_SCALE = 85;

function clampScale(value: number): number {
  return Math.min(Math.max(Math.round(value / STEP) * STEP, MIN_SCALE), MAX_SCALE);
}

function getBrowserLanguage(): Language {
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("ru")) {
    return "ru";
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [scale, setScaleState] = useState<Scale>(DEFAULT_SCALE);
  const [theme, setThemeState] = useState<Theme>("light");
  const [quests, setQuests] = useState<DailyTask[]>(initialTasks);
  const [bonusXp, setBonusXp] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("focus-xp-language");
    if (storedLanguage === "en" || storedLanguage === "ru") {
      setLanguageState(storedLanguage);
    } else {
      setLanguageState(getBrowserLanguage());
    }

    const storedScale = Number(window.localStorage.getItem("focus-xp-scale"));
    if (Number.isFinite(storedScale) && storedScale > 0) {
      setScaleState(clampScale(storedScale));
    }

    const storedTheme = window.localStorage.getItem("focus-xp-theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      setThemeState(storedTheme);
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem("focus-xp-language", language);
    }
  }, [hydrated, language]);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem("focus-xp-scale", String(scale));
    }
  }, [hydrated, scale]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (hydrated) {
      window.localStorage.setItem("focus-xp-theme", theme);
    }
  }, [hydrated, theme]);

  const value = useMemo<AppContextValue>(() => {
    const setScale = (nextScale: Scale) => setScaleState(clampScale(nextScale));

    return {
      language,
      setLanguage: setLanguageState,
      toggleLanguage: () => setLanguageState((current) => (current === "en" ? "ru" : "en")),
      scale,
      setScale,
      increaseScale: () => setScaleState((current) => clampScale(current + STEP)),
      decreaseScale: () => setScaleState((current) => clampScale(current - STEP)),
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((current) => (current === "light" ? "dark" : "light")),
      t: getTranslations(language),
      quests,
      addQuest: (title: string, category: Category, xp: number) => {
        const cleanTitle = title.trim();
        if (!cleanTitle || xp <= 0) {
          return;
        }

        setQuests((current) => [{ id: Date.now(), title: cleanTitle, category, xp, status: "pending" }, ...current]);
      },
      completeQuest: (questId: number) => {
        const questToComplete = quests.find((quest) => quest.id === questId);
        if (!questToComplete || questToComplete.status === "completed") {
          return;
        }

        setBonusXp((currentBonus) => currentBonus + questToComplete.xp);
        setQuests((current) => current.map((quest) => quest.id === questId ? { ...quest, status: "completed" } : quest));
      },
      completedCount: countCompletedTasks(quests),
      todayXp: stats.todayXp + bonusXp,
      balanceXp: stats.totalXp + bonusXp,
    };
  }, [bonusXp, language, quests, scale, theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppSettings() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppSettings must be used inside LanguageProvider");
  }

  return context;
}

export const scaleLimits = { min: MIN_SCALE, max: MAX_SCALE, step: STEP, default: DEFAULT_SCALE };
export const scaleOptions = [90, 100, 110, 125] as const;
