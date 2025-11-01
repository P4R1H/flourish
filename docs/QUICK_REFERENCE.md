# Flourish - Development Quick Reference

## Getting Started Checklist

### Prerequisites
- [x] Node.js installed (v18+)
- [x] Expo CLI installed (`npm install -g expo-cli`)
- [x] Android Studio (for emulator) or physical Android device
- [x] Code editor (VS Code recommended)

### Initial Setup Commands
```bash
# Navigate to project directory
cd c:\Mine\Dev\appdev\journal

# Initialize Expo project with TypeScript
npx create-expo-app . --template expo-template-blank-typescript

# Install core dependencies
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install zustand expo-sqlite @react-native-async-storage/async-storage
npm install react-native-reanimated react-native-gesture-handler
npm install react-native-markdown-display
npm install date-fns
npm install expo-notifications expo-file-system expo-sharing expo-image-picker
npm install react-hook-form zod

# Install dev dependencies
npm install --save-dev @types/react @types/react-native
npm install --save-dev eslint prettier eslint-config-prettier
npm install --save-dev @typescript-eslint/eslint-plugin @typescript-eslint/parser

# Start development server
npx expo start
```

---

## Project Structure Setup

```bash
# Create directory structure
mkdir src
cd src
mkdir components screens services store types utils theme constants

# Component subdirectories
cd components
mkdir common journal goals habits navigation
cd ..

# Back to root
cd ..
```

---

## File Creation Order

### Phase 1: Theme & Foundation
1. `src/theme/colors.ts` - Color definitions
2. `src/theme/typography.ts` - Text styles
3. `src/theme/spacing.ts` - Spacing constants
4. `src/theme/theme.ts` - Combined theme export
5. `src/constants/index.ts` - App constants

### Phase 2: Types
6. `src/types/user.ts`
7. `src/types/journal.ts`
8. `src/types/goal.ts`
9. `src/types/habit.ts`

### Phase 3: Database & Services
10. `src/services/database.ts` - SQLite setup
11. `src/services/userService.ts`
12. `src/services/journalService.ts`
13. `src/services/goalService.ts`
14. `src/services/habitService.ts`

### Phase 4: State Management
15. `src/store/userStore.ts`
16. `src/store/journalStore.ts`
17. `src/store/goalStore.ts`
18. `src/store/habitStore.ts`

### Phase 5: Utils
19. `src/utils/dateUtils.ts`
20. `src/utils/streakCalculator.ts`
21. `src/utils/validators.ts`
22. `src/utils/quotes.ts`

### Phase 6: Common Components
23. `src/components/common/Button.tsx`
24. `src/components/common/Card.tsx`
25. `src/components/common/Input.tsx`
26. `src/components/common/FAB.tsx`
27. `src/components/common/Chip.tsx`
28. `src/components/common/EmptyState.tsx`

### Phase 7: Screens
29. `src/screens/OnboardingScreen.tsx`
30. `src/screens/HomeScreen.tsx`
31. `src/screens/JournalScreen.tsx`
32. `src/screens/JournalEditorScreen.tsx`
33. `src/screens/GoalsScreen.tsx`
34. `src/screens/HabitsScreen.tsx`
35. `src/screens/HabitDetailScreen.tsx`
36. `src/screens/SettingsScreen.tsx`

### Phase 8: Navigation
37. `src/components/navigation/BottomTabNavigator.tsx`
38. `src/components/navigation/RootNavigator.tsx`

### Phase 9: Feature Components
39. Journal components
40. Goals components
41. Habits components

---

## Code Snippets

### Theme Hook
```typescript
// src/hooks/useTheme.ts
import { useColorScheme } from 'react-native';
import { useUserStore } from '../store/userStore';
import { lightColors, darkColors } from '../theme/colors';

export const useTheme = () => {
  const systemColorScheme = useColorScheme();
  const { theme } = useUserStore();
  
  const isDark = theme === 'dark' || 
    (theme === 'auto' && systemColorScheme === 'dark');
  
  return {
    colors: isDark ? darkColors : lightColors,
    isDark,
  };
};
```

### Database Service Template
```typescript
// src/services/database.ts
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('flourish.db');

export const initDatabase = () => {
  return new Promise<void>((resolve, reject) => {
    db.transaction(tx => {
      // Create tables here
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          onboarding_complete INTEGER DEFAULT 0,
          created_at INTEGER NOT NULL
        );`,
        [],
        () => console.log('Users table created'),
        (_, error) => {
          console.error('Error creating users table:', error);
          return false;
        }
      );
      // More tables...
    }, reject, resolve);
  });
};
```

### Zustand Store Template
```typescript
// src/store/exampleStore.ts
import { create } from 'zustand';

interface ExampleState {
  data: any[];
  isLoading: boolean;
  
  // Actions
  load: () => Promise<void>;
  add: (item: any) => Promise<void>;
}

export const useExampleStore = create<ExampleState>((set) => ({
  data: [],
  isLoading: false,
  
  load: async () => {
    set({ isLoading: true });
    try {
      // Fetch from service
      const data = await exampleService.getAll();
      set({ data, isLoading: false });
    } catch (error) {
      console.error(error);
      set({ isLoading: false });
    }
  },
  
  add: async (item) => {
    try {
      await exampleService.create(item);
      set(state => ({ data: [...state.data, item] }));
    } catch (error) {
      console.error(error);
    }
  },
}));
```

### Reusable Button Component
```typescript
// src/components/common/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'filled' | 'outlined' | 'text';
  loading?: boolean;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'filled',
  loading = false,
  disabled = false,
}) => {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'filled' && { backgroundColor: colors.primary },
        variant === 'outlined' && { 
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.outline,
        },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'filled' ? colors.onPrimary : colors.primary} />
      ) : (
        <Text
          style={[
            styles.text,
            { color: variant === 'filled' ? colors.onPrimary : colors.primary },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 40,
    paddingHorizontal: 24,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
  disabled: {
    opacity: 0.38,
  },
});
```

---

## Common Patterns

### Service Layer Pattern
```typescript
class ExampleService {
  async getAll(): Promise<Item[]> {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'SELECT * FROM items ORDER BY created_at DESC',
          [],
          (_, { rows }) => resolve(rows._array),
          (_, error) => {
            reject(error);
            return false;
          }
        );
      });
    });
  }
  
  async create(item: CreateItemDTO): Promise<Item> {
    const id = uuid.v4();
    const now = Date.now();
    
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'INSERT INTO items (id, name, created_at) VALUES (?, ?, ?)',
          [id, item.name, now],
          () => resolve({ id, ...item, created_at: now }),
          (_, error) => {
            reject(error);
            return false;
          }
        );
      });
    });
  }
}

export const exampleService = new ExampleService();
```

### Safe Area Pattern
```typescript
import { SafeAreaView } from 'react-native-safe-area-context';

export const ExampleScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Content */}
    </SafeAreaView>
  );
};
```

### Loading State Pattern
```typescript
const { data, isLoading } = useExampleStore();

if (isLoading) {
  return <LoadingSpinner />;
}

if (data.length === 0) {
  return <EmptyState />;
}

return <DataList data={data} />;
```

---

## Testing Commands

```bash
# Run on Android emulator
npx expo start --android

# Run on physical device (scan QR code)
npx expo start

# Clear cache if needed
npx expo start --clear

# Type check
npx tsc --noEmit

# Lint
npx eslint src/

# Format
npx prettier --write src/
```

---

## Build Commands

```bash
# Development build
eas build --profile development --platform android

# Preview build (APK for testing)
eas build --profile preview --platform android

# Production build (AAB for Play Store)
eas build --profile production --platform android

# Install development build
eas build:run --profile development --platform android
```

---

## Debugging Tips

### Common Issues

#### 1. Metro bundler issues
```bash
npx expo start --clear
# or
rm -rf node_modules
npm install
```

#### 2. Database not working
```typescript
// Check database initialization
useEffect(() => {
  initDatabase()
    .then(() => console.log('Database initialized'))
    .catch(error => console.error('Database error:', error));
}, []);
```

#### 3. Navigation errors
```typescript
// Make sure screens are properly typed
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  JournalEditor: { entryId?: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'JournalEditor'>;
```

#### 4. Theme not updating
```typescript
// Force re-render when theme changes
const { colors, isDark } = useTheme();

useEffect(() => {
  // Component will re-render when theme changes
}, [isDark]);
```

---

## Git Workflow

```bash
# Initialize repo
git init
git add .
git commit -m "Initial commit: Project setup"

# Create feature branches
git checkout -b feature/onboarding
git checkout -b feature/journal
git checkout -b feature/goals
git checkout -b feature/habits

# Commit often with clear messages
git add .
git commit -m "feat: Add journal editor with markdown support"
git commit -m "fix: Fix streak calculation for negative habits"
git commit -m "style: Update card design to match Material 3"
git commit -m "refactor: Extract button component"
```

### Commit Message Convention
- `feat:` New feature
- `fix:` Bug fix
- `style:` UI/styling changes
- `refactor:` Code restructuring
- `docs:` Documentation
- `test:` Testing
- `chore:` Maintenance

---

## Performance Optimization Checklist

- [ ] Use `React.memo` for expensive components
- [ ] Implement `useMemo` for expensive calculations
- [ ] Use `useCallback` for function props
- [ ] Optimize FlatList with proper props
- [ ] Lazy load images
- [ ] Implement pagination for long lists
- [ ] Use database indexes
- [ ] Batch database operations
- [ ] Minimize re-renders
- [ ] Profile with React DevTools

---

## Pre-Launch Checklist

### Functionality
- [ ] All features working
- [ ] No console errors
- [ ] Proper error handling
- [ ] Offline functionality
- [ ] Data persistence

### Design
- [ ] Both themes look good
- [ ] Consistent spacing
- [ ] Smooth animations
- [ ] Proper touch feedback
- [ ] Empty states

### Technical
- [ ] TypeScript strict mode passes
- [ ] No warnings in console
- [ ] App icon set
- [ ] Splash screen set
- [ ] Version numbers updated

### Testing
- [ ] Test on physical device
- [ ] Test all CRUD operations
- [ ] Test edge cases
- [ ] Test with large datasets
- [ ] Test notifications

### Play Store
- [ ] Screenshots taken
- [ ] Description written
- [ ] Privacy policy created
- [ ] Signing keys generated
- [ ] Build uploaded

---

## Useful Resources

### Documentation
- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Zustand](https://github.com/pmndrs/zustand)
- [Material Design 3](https://m3.material.io/)

### Tools
- [Expo Snack](https://snack.expo.dev/) - Test code online
- [React Native Directory](https://reactnative.directory/) - Find packages
- [Material Theme Builder](https://m3.material.io/theme-builder) - Generate colors

### Community
- [Expo Discord](https://chat.expo.dev/)
- [React Native Community](https://www.reactiflux.com/)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)

---

## Next Steps

1. **Review all documentation** - Make sure you understand the architecture
2. **Set up the project** - Run the initialization commands
3. **Start with Phase 1** - Theme and foundation
4. **Build incrementally** - One feature at a time
5. **Test frequently** - Don't wait until the end
6. **Have fun!** - This is your personal app, make it yours

---

**Ready to build? Let's start with Phase 1! 🚀**
