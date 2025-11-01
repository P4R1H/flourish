# Flourish - Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         React Native App                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────────────────────────────────────────┐    │
│  │                    SCREENS LAYER                    │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │  Home    │  │ Journal  │  │  Goals   │  etc.   │    │
│  │  │  Screen  │  │  Screen  │  │  Screen  │         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
│                          ↕                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │                  COMPONENT LAYER                    │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │  Button  │  │   Card   │  │   FAB    │  etc.   │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
│                          ↕                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │              STATE MANAGEMENT (Zustand)             │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │  User    │  │ Journal  │  │  Goals   │  Habit  │    │
│  │  │  Store   │  │  Store   │  │  Store   │  Store  │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
│                          ↕                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │                   SERVICE LAYER                     │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │  User    │  │ Journal  │  │  Goals   │  Habit  │    │
│  │  │ Service  │  │ Service  │  │ Service  │ Service │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
│                          ↕                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │                   DATABASE LAYER                    │    │
│  │              SQLite (expo-sqlite)                   │    │
│  │                                                      │    │
│  │  ┌──────┐  ┌──────┐  ┌──────┐  ┌──────┐           │    │
│  │  │users │  │journal│ │goals │  │habits│  etc.     │    │
│  │  │table │  │table  │ │table │  │table │           │    │
│  │  └──────┘  └──────┘  └──────┘  └──────┘           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                               │
│  ┌────────────────────────────────────────────────────┐    │
│  │                  UTILITY LAYER                      │    │
│  │  • Date Utils  • Streak Calculator  • Validators   │    │
│  │  • Quotes      • Theme System       • Constants    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### Reading Data (Example: Loading Journal Entries)

```
Screen (JournalScreen)
    ↓ useEffect
Store (journalStore.loadEntries)
    ↓ calls
Service (journalService.getAll)
    ↓ queries
Database (SQLite)
    ↓ returns data
Service
    ↓ returns processed data
Store (updates state)
    ↓ triggers re-render
Screen (displays data)
```

### Writing Data (Example: Creating Journal Entry)

```
Screen (JournalEditorScreen)
    ↓ user submits
Store (journalStore.createEntry)
    ↓ calls
Service (journalService.create)
    ↓ inserts into
Database (SQLite)
    ↓ returns success
Service
    ↓ returns new entry
Store (updates state)
    ↓ navigates back
Screen (shows updated list)
```

---

## Feature Module Structure

### Journal Module
```
Journal Feature
├── Screen: JournalScreen (list)
├── Screen: JournalEditorScreen (create/edit)
├── Store: journalStore (state management)
├── Service: journalService (business logic)
├── Components:
│   ├── JournalCard
│   ├── JournalList
│   ├── MoodPicker
│   └── MarkdownEditor
└── Types: journal.ts
```

### Goals Module
```
Goals Feature
├── Screen: GoalsScreen
├── Store: goalStore
├── Service: goalService
├── Components:
│   ├── GoalCard
│   ├── GoalForm
│   ├── SubGoalList
│   └── ProgressBar
└── Types: goal.ts
```

### Habits Module
```
Habits Feature
├── Screen: HabitsScreen (overview)
├── Screen: HabitDetailScreen
├── Store: habitStore
├── Service: habitService
├── Components:
│   ├── HabitCard
│   ├── HabitForm
│   ├── CalendarHeatmap
│   ├── MilestoneBadge
│   └── StatisticsView
├── Utils: streakCalculator.ts
└── Types: habit.ts
```

---

## Navigation Flow

```
App Launch
    ↓
Check Onboarding Status
    ↓
┌───────────────┬───────────────┐
│   First Time  │  Returning    │
│               │               │
│ Onboarding    │  Main App     │
│  Screen       │  (Bottom Tabs)│
│     ↓         │               │
│  Complete     │               │
│     ↓         │               │
└───────────────┴───────────────┘
            ↓
    Main App (Bottom Tabs)
            ↓
    ┌───────┬───────┬───────┬───────┐
    │ Home  │Journal│ Goals │Habits │
    └───────┴───────┴───────┴───────┘
            ↓
    Modal Screens (Stack)
    • JournalEditor
    • HabitDetail
    • Settings
```

---

## Database Relationships

```
users (1)
    │
    └── (user preferences, theme, name)

journal_entries (1) ──────┐
    │                     │
    └── journal_photos (N)│
        (many photos      │
         per entry)       │
                          │
goals (1) ────────┐       │
    │             │       │
    └── sub_goals (N)     │
        (many sub-goals   │
         per goal)        │
                          │
habits (1) ────────┬──────┘
    │              │
    ├── habit_check_ins (N)
    │   (many check-ins per habit)
    │
    └── habit_breaks (N)
        (history of breaks)
```

---

## State Management Pattern

### Zustand Store Structure
```typescript
interface FeatureStore {
  // State
  data: Item[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  load: () => Promise<void>;
  create: (item) => Promise<void>;
  update: (id, updates) => Promise<void>;
  delete: (id) => Promise<void>;
}
```

### Usage Pattern
```typescript
// In component
const { data, isLoading, load, create } = useFeatureStore();

useEffect(() => {
  load(); // Load data on mount
}, []);

const handleCreate = async (newItem) => {
  await create(newItem);
  // Store automatically updates state
};
```

---

## Theme System Structure

```
Theme Context
    ↓
useTheme Hook
    ↓
Returns { colors, isDark }
    ↓
Components use theme colors
    ↓
Auto-updates on theme change
```

### Theme Provider Pattern
```typescript
// useTheme hook checks:
1. User's theme preference (from store)
2. If "auto", check system color scheme
3. Return appropriate color palette

// Components always use:
const { colors } = useTheme();
style={{ backgroundColor: colors.surface }}
// Never hardcode colors!
```

---

## Performance Optimization Strategy

### List Rendering
```
FlatList
    ↓
• getItemLayout (for fixed heights)
• keyExtractor (stable keys)
• windowSize (render window)
• maxToRenderPerBatch
• React.memo on list items
    ↓
Smooth 60fps scrolling
```

### Database Queries
```
Service Layer
    ↓
• Use prepared statements
• Add indexes on frequently queried columns
• Batch operations
• Pagination (50 items per page)
    ↓
Fast query execution
```

### Component Rendering
```
Component Tree
    ↓
• React.memo for pure components
• useMemo for expensive calculations
• useCallback for function props
• Avoid inline functions in render
    ↓
Minimized re-renders
```

---

## Error Handling Strategy

```
Error Occurs
    ↓
Try-Catch in Service Layer
    ↓
Log Error (console/tracking)
    ↓
Return error to Store
    ↓
Store updates error state
    ↓
Component shows error UI
    ↓
User can retry
```

---

## Async Operation Pattern

```typescript
// Standard pattern for async operations

const operation = async () => {
  set({ isLoading: true, error: null });
  
  try {
    const result = await service.doSomething();
    set({ data: result, isLoading: false });
    return result;
  } catch (error) {
    console.error(error);
    set({ error: error.message, isLoading: false });
    throw error;
  }
};
```

---

## Notification Flow

```
App Initialization
    ↓
Request Permissions
    ↓
Schedule Notifications
    ↓
┌─────────────────┬─────────────────┐
│ Daily Reminder  │ Milestone Alert │
│   (8:00 PM)     │  (on achievement)│
└─────────────────┴─────────────────┘
    ↓
User Taps Notification
    ↓
Navigation Handler
    ↓
Navigate to Relevant Screen
```

---

## Build & Deployment Pipeline

```
Development
    ↓
Code Changes
    ↓
Test Locally
    ↓
Commit to Git
    ↓
Create Build (EAS)
    ↓
┌─────────────────┬─────────────────┐
│  Preview (APK)  │ Production (AAB)│
│  for testing    │ for Play Store  │
└─────────────────┴─────────────────┘
    ↓
Upload to Play Console
    ↓
Internal Testing
    ↓
Production Release
```

---

## Key Design Decisions

### Why Zustand?
- Simpler than Redux
- No boilerplate
- Great TypeScript support
- Easy to test

### Why SQLite?
- Offline-first
- Fast queries
- Reliable storage
- No backend needed

### Why Expo?
- Easy setup
- Great tooling
- OTA updates
- Fast iteration

### Why TypeScript?
- Type safety
- Better IDE support
- Catch errors early
- Self-documenting code

### Why Material Design 3?
- Modern Android standard
- Well-documented
- Accessible
- Beautiful

---

*This architecture ensures maintainability, scalability, and excellent user experience!*
