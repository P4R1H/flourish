export type HabitType = 'positive' | 'negative';

export interface HabitBreak {
  id: string;
  habitId: string;
  breakDate: number;
  streakAtBreak: number;
  reason?: string;
}

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  type: HabitType;
  startDate: number;
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: number;
  isActive: boolean;
  breakHistory: HabitBreak[];
  checkIns: number[];
  createdAt: number;
}

export interface HabitStatistics {
  currentStreak: number;
  longestStreak: number;
  totalDaysTracked: number;
  successRate: number;
  averageStreakLength: number;
}
