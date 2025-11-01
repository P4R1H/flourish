# Flourish - Development TODO Checklist

Track your progress as you build Flourish! Check off items as you complete them.

---

## 📋 Phase 1: Foundation & Setup

### Project Initialization
- [ ] Run `npx create-expo-app . --template expo-template-blank-typescript`
- [ ] Install all core dependencies
- [ ] Install dev dependencies (ESLint, Prettier)
- [ ] Configure `tsconfig.json` (strict mode)
- [ ] Set up ESLint configuration
- [ ] Set up Prettier configuration
- [ ] Create folder structure (`src/`, subfolders)
- [ ] Test that app runs (`npx expo start`)

### Theme System
- [ ] Create `src/theme/colors.ts` (light + dark colors)
- [ ] Create `src/theme/typography.ts` (text styles)
- [ ] Create `src/theme/spacing.ts` (spacing constants)
- [ ] Create `src/theme/theme.ts` (combine all theme exports)
- [ ] Create `src/hooks/useTheme.ts` (theme hook)
- [ ] Test theme switching

### Database Setup
- [ ] Create `src/services/database.ts`
- [ ] Implement `initDatabase()` function
- [ ] Create `users` table
- [ ] Create `journal_entries` table
- [ ] Create `journal_photos` table
- [ ] Create `goals` table
- [ ] Create `sub_goals` table
- [ ] Create `habits` table
- [ ] Create `habit_check_ins` table
- [ ] Create `habit_breaks` table
- [ ] Create `app_settings` table
- [ ] Add indexes to tables
- [ ] Test database initialization

### TypeScript Types
- [ ] Create `src/types/user.ts`
- [ ] Create `src/types/journal.ts`
- [ ] Create `src/types/goal.ts`
- [ ] Create `src/types/habit.ts`
- [ ] Create `src/types/navigation.ts`

### Navigation Setup
- [ ] Install React Navigation packages
- [ ] Create placeholder screens (Home, Journal, Goals, Habits)
- [ ] Create `src/components/navigation/BottomTabNavigator.tsx`
- [ ] Create `src/components/navigation/RootNavigator.tsx`
- [ ] Update `App.tsx` with navigation
- [ ] Test tab navigation

---

## 📋 Phase 2: Onboarding & User Setup

### User Service
- [ ] Create `src/services/userService.ts`
- [ ] Implement `getUser()`
- [ ] Implement `createUser(name)`
- [ ] Implement `updateName(name)`
- [ ] Implement `updateTheme(theme)`
- [ ] Test all user service methods

### User Store
- [ ] Create `src/store/userStore.ts`
- [ ] Add user state
- [ ] Add `setUser` action
- [ ] Add `updateName` action
- [ ] Add `setTheme` action
- [ ] Add `completeOnboarding` action
- [ ] Test store

### Onboarding Screens
- [ ] Create `src/screens/OnboardingScreen.tsx`
- [ ] Design welcome screen (logo + illustration)
- [ ] Design name input screen
- [ ] Design feature tour screens (swipeable)
- [ ] Add skip/next buttons
- [ ] Request notification permissions
- [ ] Save user data on completion
- [ ] Navigate to home after onboarding
- [ ] Add onboarding check in `App.tsx`
- [ ] Test complete onboarding flow

---

## 📋 Phase 3: Home Dashboard

### Common Components
- [ ] Create `src/components/common/Button.tsx`
- [ ] Create `src/components/common/Card.tsx`
- [ ] Create `src/components/common/Text.tsx`
- [ ] Create `src/components/common/FAB.tsx`
- [ ] Test all common components

### Utils
- [ ] Create `src/utils/quotes.ts` with quote functions
- [ ] Create `src/utils/dateUtils.ts`
- [ ] Add date formatting functions
- [ ] Test utility functions

### Home Screen
- [ ] Create `src/screens/HomeScreen.tsx`
- [ ] Add greeting with user name
- [ ] Create summary card component
- [ ] Show total active streak days
- [ ] Show recent journal entry preview
- [ ] Show ongoing goals count
- [ ] Add daily quote display
- [ ] Add quick action buttons
- [ ] Style with proper spacing and layout
- [ ] Test with real data

---

## 📋 Phase 4: Journal Feature

### Journal Service
- [ ] Create `src/services/journalService.ts`
- [ ] Implement `getAll()`
- [ ] Implement `getById(id)`
- [ ] Implement `create(entry)`
- [ ] Implement `update(id, updates)`
- [ ] Implement `delete(id)`
- [ ] Implement `search(query)`
- [ ] Implement `addPhoto(entryId, uri)`
- [ ] Implement `removePhoto(photoId)`
- [ ] Test all methods

### Journal Store
- [ ] Create `src/store/journalStore.ts`
- [ ] Add entries state
- [ ] Add `loadEntries` action
- [ ] Add `createEntry` action
- [ ] Add `updateEntry` action
- [ ] Add `deleteEntry` action
- [ ] Add `setSearchQuery` action
- [ ] Test store

### Journal List Screen
- [ ] Create `src/screens/JournalScreen.tsx`
- [ ] Display entries in FlatList
- [ ] Show date, title, preview
- [ ] Show mood emoji
- [ ] Add pull-to-refresh
- [ ] Add search bar
- [ ] Create empty state component
- [ ] Add FAB for new entry
- [ ] Navigate to editor on tap
- [ ] Style list items

### Journal Editor
- [ ] Create `src/screens/JournalEditorScreen.tsx`
- [ ] Add title input (optional)
- [ ] Integrate markdown editor
- [ ] Add mood emoji picker
- [ ] Add photo picker button
- [ ] Display selected photos
- [ ] Add save button
- [ ] Add delete button (if editing)
- [ ] Show confirmation before delete
- [ ] Navigate back on save
- [ ] Test create and edit flows

### Journal Enhancements
- [ ] Add markdown preview toggle
- [ ] Implement export to PDF
- [ ] Implement share as text
- [ ] Test all features

---

## 📋 Phase 5: Goals Feature

### Goal Service
- [ ] Create `src/services/goalService.ts`
- [ ] Implement `getAll()`
- [ ] Implement `getById(id)`
- [ ] Implement `create(goal)`
- [ ] Implement `update(id, updates)`
- [ ] Implement `delete(id)`
- [ ] Implement `updateStatus(id, status)`
- [ ] Implement `updateOrder(goals)`
- [ ] Implement `addSubGoal(goalId, subGoal)`
- [ ] Implement `toggleSubGoal(subGoalId)`
- [ ] Implement `calculateProgress(goalId)`
- [ ] Test all methods

### Goal Store
- [ ] Create `src/store/goalStore.ts`
- [ ] Add goals state
- [ ] Add `loadGoals` action
- [ ] Add `createGoal` action
- [ ] Add `updateGoal` action
- [ ] Add `deleteGoal` action
- [ ] Add `changeStatus` action
- [ ] Add `reorderGoals` action
- [ ] Add `toggleSubGoal` action
- [ ] Test store

### Goals Screen
- [ ] Create `src/screens/GoalsScreen.tsx`
- [ ] Create three-section layout (Planned/Ongoing/Complete)
- [ ] Display goals in each section
- [ ] Add new goal form/modal
- [ ] Implement swipe to change status
- [ ] Implement drag-and-drop reordering
- [ ] Add edit goal functionality
- [ ] Add delete with confirmation
- [ ] Create empty states for sections
- [ ] Style goal cards

### Sub-goals & Progress
- [ ] Add sub-goal list to goal card
- [ ] Add checkbox for each sub-goal
- [ ] Calculate progress from sub-goals
- [ ] Show progress bar for ongoing goals
- [ ] Test sub-goal functionality

### Goal Enhancements
- [ ] Add completion celebration animation
- [ ] Implement auto-archive (7 days after complete)
- [ ] Test all features

---

## 📋 Phase 6: Habit Tracker

### Habit Service
- [ ] Create `src/services/habitService.ts`
- [ ] Implement `getAll()`
- [ ] Implement `getById(id)`
- [ ] Implement `create(habit)`
- [ ] Implement `update(id, updates)`
- [ ] Implement `delete(id)`
- [ ] Implement `checkIn(habitId, date)`
- [ ] Implement `breakStreak(habitId, reason)`
- [ ] Implement `getCheckIns(habitId, startDate, endDate)`
- [ ] Implement `calculateCurrentStreak(habitId)`
- [ ] Implement `getStatistics(habitId)`
- [ ] Test all methods

### Habit Store
- [ ] Create `src/store/habitStore.ts`
- [ ] Add habits state
- [ ] Add `loadHabits` action
- [ ] Add `createHabit` action
- [ ] Add `updateHabit` action
- [ ] Add `deleteHabit` action
- [ ] Add `checkIn` action
- [ ] Add `breakStreak` action
- [ ] Add `calculateStreak` action
- [ ] Test store

### Streak Calculator Utils
- [ ] Create `src/utils/streakCalculator.ts`
- [ ] Implement `calculateStreakFromCheckIns()`
- [ ] Implement `getLongestStreak()`
- [ ] Implement `getSuccessRate()`
- [ ] Implement `getMilestoneDate()`
- [ ] Implement `getNextMilestone()`
- [ ] Test all functions

### Habits Overview Screen
- [ ] Create `src/screens/HabitsScreen.tsx`
- [ ] Display habit cards in grid/list
- [ ] Show emoji, current streak for each
- [ ] Add new habit form/modal
- [ ] Add habit type selection (positive/negative)
- [ ] Add emoji picker
- [ ] Navigate to detail on tap
- [ ] Add delete with confirmation
- [ ] Create empty state
- [ ] Style habit cards

### Habit Detail Screen
- [ ] Create `src/screens/HabitDetailScreen.tsx`
- [ ] Show habit name and emoji
- [ ] Display current streak (large)
- [ ] Display longest streak
- [ ] Create calendar heatmap component
- [ ] Show check-in dates on heatmap
- [ ] Add "Check In" button (positive habits)
- [ ] Add "I broke it" button (negative habits)
- [ ] Show confirmation before breaking
- [ ] Display statistics section
- [ ] Show milestone badges
- [ ] Style detail view

### Habit Enhancements
- [ ] Add motivational quotes on milestones
- [ ] Add encouraging message after break
- [ ] Show break history list
- [ ] Add edit habit functionality
- [ ] Add milestone celebration animation
- [ ] Test all features

---

## 📋 Phase 7: Settings & Utilities

### Settings Screen
- [ ] Create `src/screens/SettingsScreen.tsx`
- [ ] Add user name edit form
- [ ] Add theme selector (Light/Dark/Auto)
- [ ] Add notification toggle
- [ ] Add daily reminder time picker
- [ ] Add export all data button
- [ ] Add clear all data button (with confirmation)
- [ ] Add about section (version, credits)
- [ ] Style settings screen

### Notification System
- [ ] Set up expo-notifications
- [ ] Create notification service
- [ ] Implement daily journal reminder
- [ ] Implement habit milestone notifications
- [ ] Handle notification tap navigation
- [ ] Request notification permissions
- [ ] Test notifications

### Export Functionality
- [ ] Implement export journal to PDF
- [ ] Implement export all data to JSON
- [ ] Test export features

---

## 📋 Phase 8: Polish & Refinement

### Animations
- [ ] Add screen transition animations
- [ ] Add button press feedback (scale)
- [ ] Add card press feedback
- [ ] Add goal completion animation
- [ ] Add habit milestone animation
- [ ] Add loading skeletons
- [ ] Add smooth scroll behaviors
- [ ] Test all animations

### Loading States
- [ ] Add skeleton screens for lists
- [ ] Add spinners for async operations
- [ ] Add progress indicators where needed
- [ ] Test loading states

### Error Handling
- [ ] Add error boundaries
- [ ] Implement proper error messages
- [ ] Add retry mechanisms
- [ ] Handle offline state
- [ ] Test error scenarios

### UX Improvements
- [ ] Add haptic feedback
- [ ] Improve form validation
- [ ] Add input hints
- [ ] Add tooltips where needed
- [ ] Polish visual details
- [ ] Test user flows

### Dark Mode
- [ ] Test all screens in dark mode
- [ ] Fix any contrast issues
- [ ] Ensure proper color usage
- [ ] Test theme switching

### Performance
- [ ] Optimize FlatList rendering
- [ ] Add memoization where needed
- [ ] Optimize database queries
- [ ] Test with large datasets
- [ ] Profile performance

---

## 📋 Phase 9: Testing

### Manual Testing
- [ ] Test onboarding flow
- [ ] Test journal CRUD operations
- [ ] Test goal CRUD operations
- [ ] Test habit CRUD operations
- [ ] Test streak calculations
- [ ] Test search functionality
- [ ] Test export features
- [ ] Test notifications
- [ ] Test settings changes
- [ ] Test theme switching
- [ ] Test with empty data
- [ ] Test with large datasets
- [ ] Test edge cases

### Bug Fixes
- [ ] Fix any bugs found
- [ ] Test fixes
- [ ] Verify no regressions

---

## 📋 Phase 10: Deployment

### Assets
- [ ] Design app icon (512x512)
- [ ] Create splash screen
- [ ] Take screenshots (multiple devices)
- [ ] Create feature graphic (1024x500)
- [ ] Write app description
- [ ] Write privacy policy

### Build Configuration
- [ ] Configure `app.json`
- [ ] Set proper app name
- [ ] Set package identifier
- [ ] Set version numbers
- [ ] Configure permissions
- [ ] Add adaptive icon

### Play Store Setup
- [ ] Create Google Play Console account
- [ ] Generate signing keys
- [ ] Create app listing
- [ ] Upload screenshots
- [ ] Upload feature graphic
- [ ] Fill out store listing
- [ ] Set content rating
- [ ] Publish privacy policy

### Build & Upload
- [ ] Build preview APK
- [ ] Test APK on device
- [ ] Build production AAB
- [ ] Upload to Play Console
- [ ] Submit for review
- [ ] Create internal testing track
- [ ] Test from Play Store
- [ ] Promote to production

---

## 📋 Post-Launch

### Monitoring
- [ ] Monitor crash reports
- [ ] Check user reviews
- [ ] Track app performance
- [ ] Monitor analytics

### Maintenance
- [ ] Fix critical bugs
- [ ] Release updates
- [ ] Improve based on feedback

### Future Features
- [ ] Plan feature enhancements
- [ ] Implement cloud sync
- [ ] Add widgets
- [ ] Add more features from backlog

---

## 🎉 Completion Status

**Started**: [Date]  
**Completed**: [Date]  
**Launched**: [Date]

---

*Happy coding! Track your progress and celebrate small wins along the way! 🚀*
