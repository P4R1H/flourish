# Flourish - Personal Development App

## Project Overview
A personal development Android app built with React Native (Expo) for journaling, goal tracking, and habit management. **Flourish** helps you bloom into your best self through mindful reflection and positive growth.

**App Name**: Flourish  
**Target**: Personal use with potential Play Store launch  
**Platform**: Android only  
**Framework**: React Native with Expo Go  
**Language**: TypeScript (strict mode)  
**Design Theme**: Floral & natural aesthetics with soft, botanical tones

---

## Core Features

### 1. Home Dashboard
- Personalized greeting: "Hi {Name}!"
- Today's summary card:
  - Total active streak days
  - Recent journal entry preview
  - Ongoing goals count
- Quick action buttons
- Inspirational quote of the day

### 2. Journal
- Markdown-based rich text editor
- List view with:
  - Date
  - Title (optional)
  - Preview (first 2 lines)
  - Optional mood emoji (user selectable)
  - Optional photos
- Search functionality
- Sort by date (newest first)
- Export entries as text/PDF
- Daily reminder notifications (optional)

### 3. Long-term Goals
- Three status categories:
  - Planned (using icon: seed/sprout)
  - Ongoing (using icon: growing plant)
  - Complete (using icon: blooming flower)
- Features:
  - Drag-and-drop reordering within sections
  - Swipe to change status
  - Sub-goals/checklist support
  - Progress percentage for ongoing goals
  - Celebration animation on completion
  - Auto-archive completed goals

### 4. Habit Tracker
- **Both positive and negative habits**
- Habit creation with:
  - Name
  - Type (positive/negative)
  - **Emoji icon** (user selects emoji for each habit)
- High-level overview showing:
  - **Habit emoji** (user-selected)
  - Current streak
  - Longest streak
- Individual habit details:
  - Calendar heatmap (weekly/monthly view)
  - Statistics:
    - Total days tracked
    - Success rate %
    - Average streak length
  - Break history (for negative habits)
  - Milestone badges (7, 30, 90, 365 days)
- "Break streak" button with confirmation
- Motivational quotes on milestones
- Encouraging messages after breaking streak

---

## Technical Architecture

### Tech Stack
- **Framework**: React Native (Expo Go)
- **Language**: TypeScript (strict mode)
- **State Management**: Zustand (simple, performant)
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **Database**: SQLite (`expo-sqlite`)
- **Storage**: AsyncStorage (user preferences)
- **Styling**: StyleSheet with theme system
- **Animations**: React Native Reanimated
- **Rich Text**: Markdown (react-native-markdown-display)
- **Icons**: Expo Vector Icons (Ionicons, MaterialCommunityIcons, Feather)
- **Date Handling**: date-fns
- **Forms**: React Hook Form

### Project Structure (Layer-based)
```
/src
├── /components          # Reusable UI components
│   ├── /common         # Buttons, Cards, Inputs, etc.
│   ├── /journal        # Journal-specific components
│   ├── /goals          # Goal-specific components
│   ├── /habits         # Habit-specific components
│   └── /navigation     # Navigation components
├── /screens            # Screen components
│   ├── OnboardingScreen.tsx
│   ├── HomeScreen.tsx
│   ├── JournalScreen.tsx
│   ├── JournalEditorScreen.tsx
│   ├── GoalsScreen.tsx
│   ├── HabitsScreen.tsx
│   ├── HabitDetailScreen.tsx
│   └── SettingsScreen.tsx
├── /services           # Business logic
│   ├── database.ts     # SQLite setup & migrations
│   ├── journalService.ts
│   ├── goalService.ts
│   ├── habitService.ts
│   └── userService.ts
├── /store              # Zustand stores
│   ├── userStore.ts
│   ├── journalStore.ts
│   ├── goalStore.ts
│   └── habitStore.ts
├── /types              # TypeScript types/interfaces
│   ├── user.ts
│   ├── journal.ts
│   ├── goal.ts
│   └── habit.ts
├── /utils              # Utility functions
│   ├── dateUtils.ts
│   ├── streakCalculator.ts
│   ├── validators.ts
│   └── quotes.ts
├── /theme              # Design system
│   ├── colors.ts
│   ├── typography.ts
│   ├── spacing.ts
│   └── theme.ts
├── /constants          # App constants
│   └── index.ts
└── App.tsx             # Root component
```

---

## Data Models

### User Profile
```typescript
interface User {
  id: string;
  name: string;
  onboardingComplete: boolean;
  createdAt: number;
  theme: 'light' | 'dark' | 'auto';
  notificationsEnabled: boolean;
}
```

### Journal Entry
```typescript
interface JournalEntry {
  id: string;
  title?: string;
  content: string;          // Markdown format
  mood?: string;            // Emoji (user selected)
  photos?: string[];        // File paths
  createdAt: number;
  updatedAt: number;
}
```

### Goal
```typescript
interface Goal {
  id: string;
  title: string;
  description?: string;
  status: 'planned' | 'ongoing' | 'complete';
  progress?: number;        // 0-100 for ongoing goals
  subGoals?: SubGoal[];
  createdAt: number;
  completedAt?: number;
  archivedAt?: number;
  order: number;            // For drag-and-drop ordering
}

interface SubGoal {
  id: string;
  title: string;
  completed: boolean;
}
```

### Habit
```typescript
interface Habit {
  id: string;
  name: string;
  emoji: string;            // User-selected emoji for habit
  type: 'positive' | 'negative';  // Positive: build, Negative: quit
  startDate: number;
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: number;
  isActive: boolean;
  breakHistory: HabitBreak[];
  checkIns: number[];       // Timestamps of successful days
}

interface HabitBreak {
  date: number;
  streakAtBreak: number;
  reason?: string;
}
```

---

## UI Design Language (Material 3 / Android 15+ with Floral Theme)

### Color System - Floral Palette
```typescript
// Light Theme - Soft Botanical Tones
primary: '#7C9B7D'          // Sage green (main floral accent)
onPrimary: '#FFFFFF'
primaryContainer: '#D4E8D5' // Light sage
onPrimaryContainer: '#1A3A1D'

secondary: '#8B7AA3'        // Lavender (complementary floral)
onSecondary: '#FFFFFF'
secondaryContainer: '#E8DEF8'
onSecondaryContainer: '#2D1B3D'

tertiary: '#B08A8A'         // Dusty rose (warm floral)
onTertiary: '#FFFFFF'
tertiaryContainer: '#F5E6E6'
onTertiaryContainer: '#3A2020'

background: '#FDFDF9'       // Off-white with warm undertone
surface: '#FDFDF9'
surfaceVariant: '#E8F0E8'   // Light botanical
onSurface: '#1C1C1A'

error: '#BA1A1A'
errorContainer: '#FFDAD6'

// Dark Theme - Evening Garden
primary: '#B8D4BA'          // Light sage
onPrimary: '#283A29'
primaryContainer: '#3F5140'
onPrimaryContainer: '#D4E8D5'

secondary: '#CDB4E7'        // Light lavender
onSecondary: '#372952'
secondaryContainer: '#4E3F69'
onSecondaryContainer: '#E8DEF8'

tertiary: '#E5C3C3'         // Pale rose
onTertiary: '#4A2F2F'
tertiaryContainer: '#634545'
onTertiaryContainer: '#F5E6E6'

background: '#1A1C18'       // Dark with green undertone
surface: '#1A1C18'
surfaceVariant: '#424940'   // Dark botanical
onSurface: '#E3E3DF'
```

### Typography
- **Display**: 57sp, bold (Home greeting)
- **Headline**: 32sp, bold (Screen titles)
- **Title**: 22sp, medium (Card titles)
- **Body**: 16sp, regular (Content)
- **Label**: 14sp, medium (Buttons, tabs)

### Design Principles - Floral Aesthetic
- **Rounded corners**: 16dp for cards, 28dp for buttons (petal-soft edges)
- **Padding**: 16-24dp generous spacing (breathing room like nature)
- **Elevation**: Subtle shadows + surface tints
- **Animations**: Spring physics (300-400ms) - organic, flowing movements
- **Touch targets**: Minimum 48dp
- **FAB**: 56dp diameter, positioned 16dp from edges
- **Floral iconography**: Use botanical/nature-inspired icons throughout

### Component Styling
- Cards with 2dp elevation and botanical tints
- Bottom nav with active indicator (pill shape)
- FAB with extended variant for primary actions
- Chips for tags/status (outline or filled)
- Snackbars for confirmations
- Dialog modals for destructive actions
- Floral accent elements (subtle leaf/petal decorations)

---

## Navigation Structure

```
Root Navigator (Bottom Tabs)
├── Home Tab (Icon: home/flower)
│   └── HomeScreen
├── Journal Tab (Icon: book/journal)
│   ├── JournalListScreen
│   └── JournalEditorScreen (Modal)
├── Goals Tab (Icon: target/sprout)
│   └── GoalsScreen
└── Habits Tab (Icon: trending-up/growth)
    ├── HabitsOverviewScreen
    └── HabitDetailScreen

Modal Stack (Global)
├── OnboardingScreen (First launch)
└── SettingsScreen (Top-right gear icon)
```

---

## Iconography Strategy

### Use Icon Libraries (NOT emojis) for:
- Navigation tabs (home, journal, goals, habits)
- Action buttons (add, edit, delete, search, settings)
- Goal status indicators (sprout, plant, flower icons)
- Feature icons (calendar, camera, export, etc.)
- Milestone badges (award, trophy icons)
- UI elements (chevrons, checks, close buttons)
- Floral accents and decorative elements

### Use Emojis ONLY for:
- User-selected mood in journal entries
- User-selected icons for individual habits (they choose their own emoji)

### Icon Library Selection:
- **Ionicons**: Primary icons (clean, modern)
- **MaterialCommunityIcons**: Floral/nature icons
- **Feather**: Minimalist supplementary icons

---

## Key Features Implementation Notes

### Onboarding Flow
1. **Welcome Screen**: Flourish logo + botanical illustration
2. **Name Input**: "What should we call you?"
3. **Quick Tour**: Swipeable feature overview with floral imagery
4. **Permissions**: Request notification permissions

### Streak Calculation Logic
- **Positive Habits**: User manually checks in daily
- **Negative Habits**: Auto-increments unless user reports break
- Streak breaks at midnight if no check-in (positive) or break reported (negative)
- Grace period: None (strict accountability)

### Data Persistence
- SQLite for all entities (journals, goals, habits)
- AsyncStorage for user preferences (theme, notifications)
- Database migrations system for schema changes
- Auto-backup to local storage weekly

### Notifications
- Daily journal reminder (customizable time)
- Milestone celebrations (habit streaks)
- Goal deadline reminders (if implemented later)

### Export Functionality
- Journal: PDF with formatting + photos
- All data: JSON export for backup
- Share individual entries as text

---

## Future Enhancement Ideas (Post-MVP)
- Cloud sync (Google Drive)
- Widgets for home screen (botanical themed)
- Weekly/monthly reflection prompts
- Habit analytics dashboard
- Custom themes/colors (different floral palettes)
- Voice journaling
- Goal categories/tags
- Habit templates library
- Social sharing (anonymized)
- Seasonal theme variations (spring bloom, autumn colors, etc.)

---

## Development Phases

### Phase 1: Foundation (Week 1)
- Project setup with Expo + TypeScript
- Theme system implementation (floral palette)
- Database setup with migrations
- Navigation structure
- Onboarding flow

### Phase 2: Core Features (Week 2-3)
- Journal (list, editor, markdown)
- Goals (CRUD, status management)
- Habits (creation, tracking)
- Home dashboard

### Phase 3: Polish (Week 4)
- Animations and transitions
- Dark mode refinement
- Settings screen
- Export functionality
- Notifications
- Floral UI polish and accents

### Phase 4: Testing & Deployment
- Manual testing on physical device
- Bug fixes and refinements
- Play Store preparation
- App icon (floral design), splash screen, screenshots
- Privacy policy & store listing

---

## Performance Considerations
- Lazy loading for journal list (virtualized)
- Image optimization and caching
- Database query optimization with indexes
- Memoization for expensive calculations
- Debounced search inputs

---

## Accessibility Features
- Screen reader labels (where easy to implement)
- Sufficient color contrast ratios (especially with botanical colors)
- Touch target sizes (48dp minimum)
- Focus indicators for keyboard navigation

---

## App Metadata

### App Name
**Flourish**

### Tagline
"Bloom into your best self through mindful growth and reflection"

### Alternative Taglines
- "Where personal growth blossoms"
- "Cultivate your best self, one day at a time"
- "Your garden of personal development"

### Play Store Category
Productivity / Self-Improvement / Lifestyle

### Keywords
Personal development, journaling, habit tracker, goal setting, mindfulness, growth, wellness, productivity, self-improvement, botanical, nature-inspired

---

*Last Updated: November 1, 2025*
