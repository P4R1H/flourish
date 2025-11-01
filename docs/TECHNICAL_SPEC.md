# Flourish - Technical Specification

## Technology Stack Details

### Core Dependencies
```json
{
  "expo": "~51.0.0",
  "react-native": "0.74.0",
  "typescript": "^5.3.0",
  
  "react-navigation/native": "^6.1.0",
  "react-navigation/bottom-tabs": "^6.5.0",
  "react-navigation/stack": "^6.3.0",
  
  "zustand": "^4.5.0",
  "expo-sqlite": "~14.0.0",
  "@react-native-async-storage/async-storage": "^1.23.0",
  
  "react-native-reanimated": "~3.10.0",
  "react-native-gesture-handler": "~2.16.0",
  "react-native-markdown-display": "^7.0.0",
  
  "date-fns": "^3.0.0",
  "expo-notifications": "~0.28.0",
  "expo-file-system": "~17.0.0",
  "expo-sharing": "~12.0.0",
  "expo-image-picker": "~15.0.0",
  
  "react-hook-form": "^7.50.0",
  "zod": "^3.22.0"
}
```

---

## Database Schema

### SQLite Tables

#### users
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  onboarding_complete INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  theme TEXT DEFAULT 'auto',
  notifications_enabled INTEGER DEFAULT 1
);
```

#### journal_entries
```sql
CREATE TABLE journal_entries (
  id TEXT PRIMARY KEY,
  title TEXT,
  content TEXT NOT NULL,
  mood TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX idx_journal_created_at ON journal_entries(created_at DESC);
CREATE INDEX idx_journal_search ON journal_entries(title, content);
```

#### journal_photos
```sql
CREATE TABLE journal_photos (
  id TEXT PRIMARY KEY,
  entry_id TEXT NOT NULL,
  file_path TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (entry_id) REFERENCES journal_entries(id) ON DELETE CASCADE
);

CREATE INDEX idx_photos_entry ON journal_photos(entry_id);
```

#### goals
```sql
CREATE TABLE goals (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL CHECK(status IN ('planned', 'ongoing', 'complete')),
  progress INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL,
  completed_at INTEGER,
  archived_at INTEGER,
  display_order INTEGER NOT NULL
);

CREATE INDEX idx_goals_status ON goals(status, display_order);
```

#### sub_goals
```sql
CREATE TABLE sub_goals (
  id TEXT PRIMARY KEY,
  goal_id TEXT NOT NULL,
  title TEXT NOT NULL,
  completed INTEGER DEFAULT 0,
  display_order INTEGER NOT NULL,
  FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE
);

CREATE INDEX idx_subgoals_goal ON sub_goals(goal_id);
```

#### habits
```sql
CREATE TABLE habits (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  emoji TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('positive', 'negative')),
  start_date INTEGER NOT NULL,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_check_in INTEGER,
  is_active INTEGER DEFAULT 1,
  created_at INTEGER NOT NULL
);

CREATE INDEX idx_habits_active ON habits(is_active, created_at);
```

#### habit_check_ins
```sql
CREATE TABLE habit_check_ins (
  id TEXT PRIMARY KEY,
  habit_id TEXT NOT NULL,
  check_in_date INTEGER NOT NULL,
  FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE,
  UNIQUE(habit_id, check_in_date)
);

CREATE INDEX idx_checkins_habit ON habit_check_ins(habit_id, check_in_date);
```

#### habit_breaks
```sql
CREATE TABLE habit_breaks (
  id TEXT PRIMARY KEY,
  habit_id TEXT NOT NULL,
  break_date INTEGER NOT NULL,
  streak_at_break INTEGER NOT NULL,
  reason TEXT,
  FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE
);

CREATE INDEX idx_breaks_habit ON habit_breaks(habit_id, break_date);
```

#### app_settings
```sql
CREATE TABLE app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
```

---

## State Management Architecture

### Zustand Stores

#### userStore.ts
```typescript
interface UserState {
  user: User | null;
  isOnboarded: boolean;
  theme: 'light' | 'dark' | 'auto';
  
  // Actions
  setUser: (user: User) => void;
  updateName: (name: string) => Promise<void>;
  setTheme: (theme: 'light' | 'dark' | 'auto') => Promise<void>;
  completeOnboarding: () => Promise<void>;
}
```

#### journalStore.ts
```typescript
interface JournalState {
  entries: JournalEntry[];
  isLoading: boolean;
  searchQuery: string;
  
  // Actions
  loadEntries: () => Promise<void>;
  createEntry: (entry: Omit<JournalEntry, 'id'>) => Promise<void>;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  exportEntry: (id: string) => Promise<void>;
}
```

#### goalStore.ts
```typescript
interface GoalState {
  goals: Goal[];
  isLoading: boolean;
  
  // Actions
  loadGoals: () => Promise<void>;
  createGoal: (goal: Omit<Goal, 'id'>) => Promise<void>;
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  changeStatus: (id: string, status: GoalStatus) => Promise<void>;
  reorderGoals: (goals: Goal[]) => Promise<void>;
  toggleSubGoal: (goalId: string, subGoalId: string) => Promise<void>;
}
```

#### habitStore.ts
```typescript
interface HabitState {
  habits: Habit[];
  isLoading: boolean;
  
  // Actions
  loadHabits: () => Promise<void>;
  createHabit: (habit: Omit<Habit, 'id'>) => Promise<void>;
  updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  checkIn: (habitId: string) => Promise<void>;
  breakStreak: (habitId: string, reason?: string) => Promise<void>;
  calculateStreak: (habitId: string) => Promise<number>;
}
```

---

## Service Layer APIs

### journalService.ts
```typescript
class JournalService {
  async getAll(): Promise<JournalEntry[]>
  async getById(id: string): Promise<JournalEntry | null>
  async create(entry: CreateJournalEntryDTO): Promise<JournalEntry>
  async update(id: string, updates: UpdateJournalEntryDTO): Promise<void>
  async delete(id: string): Promise<void>
  async search(query: string): Promise<JournalEntry[]>
  async addPhoto(entryId: string, photoUri: string): Promise<void>
  async removePhoto(photoId: string): Promise<void>
  async exportToPDF(entryId: string): Promise<string>
}
```

### goalService.ts
```typescript
class GoalService {
  async getAll(): Promise<Goal[]>
  async getById(id: string): Promise<Goal | null>
  async create(goal: CreateGoalDTO): Promise<Goal>
  async update(id: string, updates: UpdateGoalDTO): Promise<void>
  async delete(id: string): Promise<void>
  async updateStatus(id: string, status: GoalStatus): Promise<void>
  async updateOrder(goals: { id: string; order: number }[]): Promise<void>
  async addSubGoal(goalId: string, subGoal: CreateSubGoalDTO): Promise<void>
  async toggleSubGoal(subGoalId: string): Promise<void>
  async calculateProgress(goalId: string): Promise<number>
}
```

### habitService.ts
```typescript
class HabitService {
  async getAll(): Promise<Habit[]>
  async getById(id: string): Promise<Habit | null>
  async create(habit: CreateHabitDTO): Promise<Habit>
  async update(id: string, updates: UpdateHabitDTO): Promise<void>
  async delete(id: string): Promise<void>
  async checkIn(habitId: string, date: number): Promise<void>
  async breakStreak(habitId: string, reason?: string): Promise<void>
  async getCheckIns(habitId: string, startDate: number, endDate: number): Promise<number[]>
  async calculateCurrentStreak(habitId: string): Promise<number>
  async getStatistics(habitId: string): Promise<HabitStatistics>
}
```

### userService.ts
```typescript
class UserService {
  async getUser(): Promise<User | null>
  async createUser(name: string): Promise<User>
  async updateName(name: string): Promise<void>
  async updateTheme(theme: ThemeMode): Promise<void>
  async toggleNotifications(enabled: boolean): Promise<void>
}
```

---

## Utility Functions

### dateUtils.ts
```typescript
// Format dates for display
formatDate(timestamp: number): string
formatRelativeDate(timestamp: number): string
getStartOfDay(timestamp: number): number
getEndOfDay(timestamp: number): number
getDaysDifference(start: number, end: number): number
isToday(timestamp: number): boolean
isYesterday(timestamp: number): boolean
```

### streakCalculator.ts
```typescript
// Calculate streaks from check-in data
calculateStreakFromCheckIns(checkIns: number[], type: 'positive' | 'negative'): number
getLongestStreak(checkIns: number[]): number
getSuccessRate(checkIns: number[], totalDays: number): number
getMilestoneDate(startDate: number, milestone: number): number
getNextMilestone(currentStreak: number): number
```

### validators.ts
```typescript
// Form validation schemas using Zod
journalEntrySchema: ZodSchema
goalSchema: ZodSchema
habitSchema: ZodSchema
userNameSchema: ZodSchema
```

### quotes.ts
```typescript
// Motivational quotes system
getRandomQuote(): Quote
getMilestoneQuote(streak: number): Quote
getBreakRecoveryQuote(): Quote
getDailyQuote(): Quote
```

---

## Animation Specifications

### Transitions
- **Screen transitions**: Slide from right (300ms)
- **Modal presentations**: Slide from bottom (350ms)
- **Tab switches**: Fade + slight scale (250ms)

### Interactions
- **Button press**: Scale down to 0.95 (100ms)
- **Card press**: Scale down to 0.98 + elevation increase (150ms)
- **Swipe actions**: Follow finger with spring physics
- **Drag-and-drop**: Lift effect (scale 1.05) + shadow

### Success Animations
- **Goal completion**: Confetti + scale pulse (1000ms)
- **Habit milestone**: Badge bounce + shine effect (800ms)
- **Entry saved**: Checkmark fade-in (400ms)

### Loading States
- **Skeleton screens**: Shimmer effect (1200ms loop)
- **Pull-to-refresh**: Spinner rotation
- **Infinite scroll**: Bottom spinner

---

## Notification System

### Notification Types
1. **Daily Journal Reminder**
   - Default time: 8:00 PM
   - Title: "Time to reflect 📝"
   - Body: "How was your day, {Name}?"

2. **Habit Milestone**
   - Trigger: On reaching 7, 30, 90, 365 days
   - Title: "🎉 {Streak} days strong!"
   - Body: "You've maintained {HabitName} for {Streak} days!"

3. **Streak Warning** (Optional)
   - Trigger: 11:00 PM if positive habit not checked in
   - Title: "Don't break the streak! ⚡"
   - Body: "Remember to check in for {HabitName}"

### Implementation
- Use `expo-notifications`
- Store notification IDs with habits/settings
- Cancel/reschedule on user changes
- Handle background/foreground states

---

## Theme System

### Colors Structure
```typescript
interface ThemeColors {
  // Base
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  
  // Surfaces
  background: string;
  surface: string;
  surfaceVariant: string;
  
  // Content
  onBackground: string;
  onSurface: string;
  onSurfaceVariant: string;
  
  // Semantic
  error: string;
  success: string;
  warning: string;
  info: string;
  
  // Functional
  outline: string;
  shadow: string;
  scrim: string;
}
```

### Typography Structure
```typescript
interface Typography {
  displayLarge: TextStyle;
  headlineLarge: TextStyle;
  headlineMedium: TextStyle;
  titleLarge: TextStyle;
  titleMedium: TextStyle;
  bodyLarge: TextStyle;
  bodyMedium: TextStyle;
  labelLarge: TextStyle;
  labelMedium: TextStyle;
}
```

### Spacing System
```typescript
const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;
```

---

## Error Handling

### Database Errors
- Wrap all DB operations in try-catch
- Log errors to console (dev) or error tracking (prod)
- Show user-friendly error messages
- Implement retry logic for transient failures

### Network Errors
- Handle offline state gracefully
- Queue operations for when online
- Show offline indicator

### User Input Errors
- Validate forms with Zod schemas
- Show inline error messages
- Prevent submission until valid

### Crash Recovery
- Implement error boundaries
- Save work-in-progress to temp storage
- Offer recovery on app restart

---

## Performance Optimization

### List Rendering
- Use `FlatList` with `getItemLayout` for fixed heights
- Implement `windowSize` and `maxToRenderPerBatch`
- Use `React.memo` for list items
- Lazy load images with placeholder

### Database Queries
- Use prepared statements
- Implement pagination (50 items per page)
- Create indexes on frequently queried columns
- Batch operations where possible

### Memory Management
- Clean up listeners on unmount
- Cancel pending async operations
- Optimize image sizes before storage
- Implement image caching

### Bundle Size
- Use dynamic imports for large dependencies
- Enable Hermes engine
- Implement code splitting per screen

---

## Security Considerations

### Data Storage
- SQLite database encrypted at rest (device encryption)
- No sensitive data in AsyncStorage
- Clear data on logout (future feature)

### Photos
- Store in app's private directory
- Clean up orphaned photos periodically

### Exports
- Ask for permissions before file access
- Validate file paths to prevent traversal

---

## Testing Strategy (Future)

### Manual Testing Checklist
- [ ] Onboarding flow
- [ ] Create/edit/delete in all features
- [ ] Streak calculations
- [ ] Dark mode toggle
- [ ] Offline functionality
- [ ] Notification delivery
- [ ] Export functionality
- [ ] Database migrations

### Edge Cases to Test
- Empty states
- Very long content
- Many photos per entry
- 1000+ journal entries
- Multiple simultaneous habits
- Streak edge cases (timezone changes)

---

## Deployment Checklist

### Pre-Launch
- [ ] App icon (512x512 PNG)
- [ ] Splash screen
- [ ] Privacy policy
- [ ] App signing keys
- [ ] Version numbering (1.0.0)

### Play Store Assets
- [ ] Screenshots (phone + tablet)
- [ ] Feature graphic (1024x500)
- [ ] App description
- [ ] Category selection
- [ ] Content rating

### Build Configuration
```json
{
  "expo": {
    "name": "Flourish",
    "slug": "flourish-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#7C9B7D"
    },
    "android": {
      "package": "com.yourname.flourish",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#7C9B7D"
      },
      "permissions": [
        "NOTIFICATIONS",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    }
  }
}
```

---

*Last Updated: November 1, 2025*
