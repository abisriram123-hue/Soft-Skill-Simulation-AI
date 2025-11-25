import { createContext, useContext, useState, ReactNode } from 'react';
import { UserProgress, SimulationResult, Achievement } from '../types';

interface AppContextType {
  userProgress: UserProgress;
  updateProgress: (result: SimulationResult) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialAchievements: Achievement[] = [
  { id: 'first_sim', title: 'First Steps', description: 'Complete your first simulation', icon: '🎯', earned: false },
  { id: 'empathy_master', title: 'Empathy Master', description: 'Score 90+ in empathy', icon: '❤️', earned: false },
  { id: 'level_5', title: 'Rising Star', description: 'Reach level 5', icon: '⭐', earned: false },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] = useState<UserProgress>({
    level: 1,
    currentXP: 0,
    xpToNextLevel: 100,
    skillScores: {
      empathy: 65,
      communication: 70,
      conflictHandling: 60,
    },
    achievements: initialAchievements,
    completedScenarios: [],
  });

  const updateProgress = (result: SimulationResult) => {
    setUserProgress((prev) => {
      const newXP = prev.currentXP + result.xpEarned;
      let newLevel = prev.level;
      let xpToNextLevel = prev.xpToNextLevel;

      if (newXP >= xpToNextLevel) {
        newLevel += 1;
        xpToNextLevel = newLevel * 100;
      }

      const newAchievements = prev.achievements.map((achievement) => {
        const newAch = result.newAchievements.find((a) => a.id === achievement.id);
        return newAch ? { ...achievement, earned: true } : achievement;
      });

      return {
        ...prev,
        level: newLevel,
        currentXP: newXP,
        xpToNextLevel,
        skillScores: result.skillScores,
        achievements: newAchievements,
        completedScenarios: [...prev.completedScenarios, result.scenarioId],
      };
    });
  };

  return (
    <AppContext.Provider value={{ userProgress, updateProgress }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
