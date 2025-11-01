# Flourish - Personal Development App

A beautiful, production-quality personal development app for Android, built with React Native and Expo. Track your journal entries, long-term goals, and habit streaks—all in one place.

![Status](https://img.shields.io/badge/status-in%20development-yellow)
![Platform](https://img.shields.io/badge/platform-Android-green)
![License](https://img.shields.io/badge/license-Personal%20Use-blue)

---

## Features

### Journal
- Rich markdown editor for expressive writing
- Attach photos to capture memories
- Mood tracking with emoji
- Search through all entries
- Export entries as PDF

### Long-term Goals
- Three status categories: Planned, Ongoing, Complete
- Sub-goals and progress tracking
- Drag-and-drop reordering
- Swipe to change status
- Celebration animations on completion

### Habit Tracker
- Track both positive habits (build) and negative habits (quit)
- Visual calendar heatmap
- Current streak and longest streak tracking
- Milestone badges (7, 30, 90, 365 days)
- Detailed statistics and analytics
- Motivational quotes and encouragement

### Dashboard
- Personalized greeting
- Today's summary (streaks, recent entries, goals)
- Daily inspirational quote
- Quick action buttons

---

## Tech Stack

- **Framework**: React Native with Expo Go
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **State Management**: Zustand
- **Database**: SQLite (expo-sqlite)
- **Styling**: StyleSheet with custom theme system
- **Animations**: React Native Reanimated
- **Rich Text**: Markdown (react-native-markdown-display)

---

## Documentation

This project includes comprehensive documentation in the `docs/` folder:

1. **[DOCS_INDEX.md](./DOCS_INDEX.md)** - Start here! Guide to all documentation
2. **[PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)** - Complete feature specifications
3. **[TECHNICAL_SPEC.md](./TECHNICAL_SPEC.md)** - Database, APIs, and technical details
4. **[UI_DESIGN_GUIDE.md](./UI_DESIGN_GUIDE.md)** - Design system with floral theme
5. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture and patterns
6. **[ROADMAP.md](./ROADMAP.md)** - 16-day development plan
7. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Developer quick reference
8. **[TODO.md](./TODO.md)** - Comprehensive task checklist

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI
- Android Studio (for emulator) OR physical Android device

### Installation

```bash
# Navigate to project directory
cd c:\Mine\Dev\appdev\journal

# Initialize Expo project
npx create-expo-app . --template expo-template-blank-typescript

# Install dependencies
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install zustand expo-sqlite @react-native-async-storage/async-storage
npm install react-native-reanimated react-native-gesture-handler
npm install react-native-markdown-display date-fns
npm install expo-notifications expo-file-system expo-sharing expo-image-picker
npm install react-hook-form zod

# Start development server
npx expo start
```

### Running the App

```bash
# Start Expo development server
npx expo start

# Press 'a' to open on Android emulator
# OR scan QR code with Expo Go app on physical device
```

---

## Project Structure

```
journal/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── common/        # Buttons, Cards, Inputs
│   │   ├── journal/       # Journal-specific components
│   │   ├── goals/         # Goal-specific components
│   │   ├── habits/        # Habit-specific components
│   │   └── navigation/    # Navigation components
│   ├── screens/           # Screen components
│   ├── services/          # Business logic & database
│   ├── store/             # Zustand state stores
│   ├── types/             # TypeScript interfaces
│   ├── utils/             # Utility functions
│   ├── theme/             # Design system (colors, typography)
│   └── constants/         # App constants
├── assets/                # Images, fonts, icons
├── docs/                  # Documentation
└── App.tsx               # Root component
```

---

## Design System

This app follows **Material Design 3** (Android 15+) guidelines with a **floral design theme**:
- Soft, natural color palette with floral tones
- Floral iconography throughout the app
- Rounded corners (16dp cards, 28dp buttons)
- Generous spacing (16-24dp)
- Smooth spring animations
- Proper elevation and shadows

See [UI_DESIGN_GUIDE.md](./UI_DESIGN_GUIDE.md) for complete design specifications.

---

## Development Timeline

**Estimated Total**: 16 days (3-4 weeks with breaks)

- **Days 1-2**: Foundation & setup
- **Day 3**: Onboarding flow
- **Day 4**: Home dashboard
- **Days 5-6**: Journal feature
- **Days 7-8**: Goals feature
- **Days 9-11**: Habit tracker
- **Day 12**: Settings & utilities
- **Days 13-14**: Polish & refinement
- **Day 15**: Testing
- **Day 16**: Play Store deployment

See [ROADMAP.md](./ROADMAP.md) for detailed breakdown.

---

## Screenshots

*Coming soon after development starts...*

---

## Testing

```bash
# Type check
npx tsc --noEmit

# Lint code
npx eslint src/

# Format code
npx prettier --write src/
```

---

## Building for Production

```bash
# Build APK for testing
eas build --profile preview --platform android

# Build AAB for Play Store
eas build --profile production --platform android
```

---

## Deployment

This app will be deployed to **Google Play Store**. See deployment checklist in [ROADMAP.md](./ROADMAP.md).

---

## Contributing

This is a personal project, but if you'd like to use this as a template for your own app, feel free to fork it!

---

## License

Personal Use Only - Not for commercial distribution

---

## Acknowledgments

- Material Design 3 guidelines by Google
- Expo team for amazing tooling
- React Native community

---

## Contact

Built with care for personal growth and development

---

## Current Status

- [x] Project planning complete
- [x] Documentation created
- [ ] Development in progress
- [ ] Testing phase
- [ ] Play Store launch

**Last Updated**: November 1, 2025

---

**Ready to start building!**

Follow the [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) to begin development.
