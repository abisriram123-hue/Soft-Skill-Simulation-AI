export interface Scenario {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xpReward: number;
  description: string;
  character: {
    name: string;
    role: string;
  };
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

export interface SkillScores {
  empathy: number;
  communication: number;
  conflictHandling: number;
}

export interface UserProgress {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  skillScores: SkillScores;
  achievements: Achievement[];
  completedScenarios: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface SimulationResult {
  scenarioId: string;
  skillScores: SkillScores;
  xpEarned: number;
  mistakes: Mistake[];
  newAchievements: Achievement[];
}

export interface Mistake {
  message: string;
  improvement: string;
}
