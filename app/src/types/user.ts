import { ThemeMode } from '../theme/theme';

export interface User {
  id: string;
  name: string;
  onboardingComplete: boolean;
  createdAt: number;
  theme: ThemeMode;
  notificationsEnabled: boolean;
}
