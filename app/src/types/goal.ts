export type GoalStatus = 'planned' | 'ongoing' | 'complete';

export interface SubGoal {
  id: string;
  title: string;
  completed: boolean;
  order: number;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  status: GoalStatus;
  progress?: number;
  subGoals?: SubGoal[];
  createdAt: number;
  completedAt?: number;
  archivedAt?: number;
  order: number;
}
