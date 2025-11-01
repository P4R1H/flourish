# Flourish - UI/UX Design Guidelines

## Design Principles

1. **Natural Growth**: Design that feels organic and flows naturally
2. **Clarity**: Every element has a clear purpose
3. **Consistency**: Uniform patterns across the app
4. **Efficiency**: Minimize steps to complete tasks
5. **Beauty**: Botanical aesthetics with attention to detail
6. **Feedback**: Immediate visual response to user actions

---

## Floral Design Theme

**Flourish** embraces a botanical, nature-inspired aesthetic with:
- Soft, natural color palette derived from plants and flowers
- Floral iconography using icon libraries (NOT emoji overuse)
- Organic, flowing animations
- Petal-soft rounded corners
- Breathing room (generous spacing like nature)
- Subtle botanical accents and decorative elements

---

## Color Palette - Botanical Tones

### Light Theme (Spring Garden)
```typescript
export const lightColors = {
  // Primary - Sage Green (botanical)
  primary: '#7C9B7D',
  onPrimary: '#FFFFFF',
  primaryContainer: '#D4E8D5',
  onPrimaryContainer: '#1A3A1D',
  
  // Secondary - Lavender (complementary floral)
  secondary: '#8B7AA3',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E8DEF8',
  onSecondaryContainer: '#2D1B3D',
  
  // Tertiary - Dusty Rose (warm floral)
  tertiary: '#B08A8A',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#F5E6E6',
  onTertiaryContainer: '#3A2020',
  
  // Error
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#410E0B',
  
  // Success - Forest Green
  success: '#4A7C59',
  onSuccess: '#FFFFFF',
  successContainer: '#C8E6C9',
  
  // Background - Off-white with warm undertone
  background: '#FDFDF9',
  onBackground: '#1C1C1A',
  
  // Surface
  surface: '#FDFDF9',
  onSurface: '#1C1C1A',
  surfaceVariant: '#E8F0E8',    // Light botanical
  onSurfaceVariant: '#424940',
  
  // Outline
  outline: '#73796F',
  outlineVariant: '#C3C9C0',
  
  // Shadow & Scrim
  shadow: '#000000',
  scrim: '#000000',
  
  // Inverse
  inverseSurface: '#303330',
  inverseOnSurface: '#F1F1EC',
  inversePrimary: '#B8D4BA',
};
```

### Dark Theme (Evening Garden)
```typescript
export const darkColors = {
  // Primary - Light Sage
  primary: '#B8D4BA',
  onPrimary: '#283A29',
  primaryContainer: '#3F5140',
  onPrimaryContainer: '#D4E8D5',
  
  // Secondary - Light Lavender
  secondary: '#CDB4E7',
  onSecondary: '#372952',
  secondaryContainer: '#4E3F69',
  onSecondaryContainer: '#E8DEF8',
  
  // Tertiary - Pale Rose
  tertiary: '#E5C3C3',
  onTertiary: '#4A2F2F',
  tertiaryContainer: '#634545',
  onTertiaryContainer: '#F5E6E6',
  
  // Error
  error: '#FFB4AB',
  onError: '#690005',
  errorContainer: '#93000A',
  onErrorContainer: '#FFDAD6',
  
  // Success
  success: '#88D498',
  onSuccess: '#00391F',
  successContainer: '#2E7D32',
  
  // Background - Dark with green undertone
  background: '#1A1C18',
  onBackground: '#E3E3DF',
  
  // Surface
  surface: '#1A1C18',
  onSurface: '#E3E3DF',
  surfaceVariant: '#424940',      // Dark botanical
  onSurfaceVariant: '#C3C9C0',
  
  // Outline
  outline: '#8C9388',
  outlineVariant: '#424940',
  
  // Shadow & Scrim
  shadow: '#000000',
  scrim: '#000000',
  
  // Inverse
  inverseSurface: '#E3E3DF',
  inverseOnSurface: '#303330',
  inversePrimary: '#557B57',
};
```

---

## Typography Scale

```typescript
export const typography = {
  // Display
  displayLarge: {
    fontSize: 57,
    lineHeight: 64,
    fontWeight: '400' as const,
  },
  displayMedium: {
    fontSize: 45,
    lineHeight: 52,
    fontWeight: '400' as const,
  },
  displaySmall: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '400' as const,
  },
  
  // Headline
  headlineLarge: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700' as const,
  },
  headlineMedium: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700' as const,
  },
  headlineSmall: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '700' as const,
  },
  
  // Title
  titleLarge: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as const,
  },
  titleMedium: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600' as const,
  },
  titleSmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600' as const,
  },
  
  // Body
  bodyLarge: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },
  bodySmall: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
  },
  
  // Label
  labelLarge: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500' as const,
  },
  labelMedium: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
  labelSmall: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
};
```

---

## Spacing System

```typescript
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Screen padding (breathing room)
export const screenPadding = spacing.md; // 16dp
```

---

## Border Radius (Petal-Soft Edges)

```typescript
export const borderRadius = {
  small: 8,
  medium: 12,
  large: 16,    // Cards - like soft petals
  xlarge: 20,
  full: 9999,
} as const;
```

---

## Elevation (Shadows)

```typescript
export const elevation = {
  none: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  low: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  high: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;
```

---

## Component Specifications

### Button

#### Primary Button (Filled)
```typescript
{
  backgroundColor: colors.primary,
  color: colors.onPrimary,
  paddingVertical: 10,
  paddingHorizontal: 24,
  borderRadius: 20,
  height: 40,
  minWidth: 64,
  elevation: elevation.none,
  // On press: scale to 0.95
}
```

#### Secondary Button (Outlined)
```typescript
{
  backgroundColor: 'transparent',
  color: colors.primary,
  paddingVertical: 10,
  paddingHorizontal: 24,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: colors.outline,
  height: 40,
  minWidth: 64,
}
```

#### Tertiary Button (Text)
```typescript
{
  backgroundColor: 'transparent',
  color: colors.primary,
  paddingVertical: 10,
  paddingHorizontal: 12,
  borderRadius: 20,
  height: 40,
}
```

---

### Card

```typescript
{
  backgroundColor: colors.surface,
  borderRadius: borderRadius.large, // 16dp - petal-soft
  padding: spacing.md, // 16dp
  elevation: elevation.low,
  // Optional: Subtle botanical tint on border
}
```

**Pressable Card:**
```typescript
{
  // Same as above, plus:
  // On press: scale to 0.98, increase elevation
}
```

---

### FAB (Floating Action Button)

#### Regular FAB
```typescript
{
  position: 'absolute',
  bottom: 16,
  right: 16,
  width: 56,
  height: 56,
  borderRadius: 16,
  backgroundColor: colors.primaryContainer,
  elevation: elevation.medium,
  justifyContent: 'center',
  alignItems: 'center',
  // On press: scale to 0.95
}
```

#### Extended FAB
```typescript
{
  // Same as above, but:
  height: 48,
  paddingHorizontal: 16,
  width: 'auto', // Grows with content
  flexDirection: 'row',
  gap: 8,
}
```

---

### Input Field

```typescript
{
  backgroundColor: colors.surfaceVariant,
  borderRadius: borderRadius.small, // 8dp
  paddingVertical: 12,
  paddingHorizontal: 16,
  fontSize: 16,
  color: colors.onSurface,
  borderWidth: 1,
  borderColor: colors.outline,
  // On focus: borderColor changes to primary
}
```

**With Label:**
```typescript
{
  // Label above input
  marginBottom: 4,
  fontSize: 12,
  color: colors.onSurfaceVariant,
}
```

---

### Bottom Navigation Bar

```typescript
{
  height: 80,
  backgroundColor: colors.surface,
  borderTopWidth: 1,
  borderTopColor: colors.outlineVariant,
  flexDirection: 'row',
  justifyContent: 'space-around',
  alignItems: 'center',
  paddingBottom: 8, // For gesture bar
}
```

**Tab Item:**
```typescript
{
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
}
```

**Active Indicator:**
```typescript
{
  position: 'absolute',
  top: 0,
  height: 32,
  width: 64,
  backgroundColor: colors.secondaryContainer,
  borderRadius: 16,
}
```

---

### Chip

#### Input Chip (Status)
```typescript
{
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: borderRadius.small,
  backgroundColor: colors.surfaceVariant,
  borderWidth: 1,
  borderColor: colors.outline,
}
```

#### Filter Chip (Selected)
```typescript
{
  // Same as above, but when selected:
  backgroundColor: colors.secondaryContainer,
  borderColor: colors.secondary,
}
```

---

### Modal/Dialog

```typescript
{
  backgroundColor: colors.surface,
  borderRadius: borderRadius.xlarge, // 20dp
  padding: spacing.lg, // 24dp
  margin: spacing.lg,
  elevation: elevation.high,
  maxWidth: 312, // Material guideline
}
```

---

### List Item

```typescript
{
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 12,
  paddingHorizontal: 16,
  minHeight: 56,
  gap: 16,
  // Divider below (except last item)
}
```

**With Leading Icon:**
```typescript
{
  // Icon: 24x24dp
  // 16dp gap to text
}
```

---

### Snackbar

```typescript
{
  position: 'absolute',
  bottom: 16,
  left: 16,
  right: 16,
  backgroundColor: colors.inverseSurface,
  borderRadius: borderRadius.small,
  padding: spacing.md,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  elevation: elevation.medium,
  // Auto-dismiss after 3-4 seconds
}
```

---

## Screen Layouts

### Home Screen
```
┌─────────────────────────┐
│  Hi, [Name]!            │ ← Display Small
│                         │
│  ┌───────────────────┐  │
│  │  Today's Summary  │  │ ← Card
│  │  [icon] X days    │  │
│  │  [icon] Recent... │  │
│  │  [icon] X goals   │  │
│  └───────────────────┘  │
│                         │
│  ┌───────────────────┐  │
│  │  Quote of Day     │  │
│  └───────────────────┘  │
│                         │
│  [Quick Actions]        │ ← Extended FABs
│                         │
└─────────────────────────┘
    [Bottom Nav Bar]
```

### Journal List Screen
```
┌─────────────────────────┐
│  Journal       [Search] │ ← Headline Large
│                         │
│  ┌───────────────────┐  │
│  │ [mood] Nov 1      │  │
│  │ Title (optional)  │  │
│  │ Preview text...   │  │ ← Cards
│  └───────────────────┘  │
│  ┌───────────────────┐  │
│  │ [mood] Oct 31     │  │
│  │ Another entry...  │  │
│  └───────────────────┘  │
│                         │
│               [FAB +]   │ ← Add entry
└─────────────────────────┘
    [Bottom Nav Bar]
```

### Goals Screen
```
┌─────────────────────────┐
│  Goals         [Filter] │
│                         │
│  [sprout] Planned (2)   │ ← Section with icon
│  ┌───────────────────┐  │
│  │ Learn React Native│  │ ← Swipe to move
│  └───────────────────┘  │
│  ┌───────────────────┐  │
│  │ Build this app    │  │
│  └───────────────────┘  │
│                         │
│  [plant] Ongoing (1)    │
│  ┌───────────────────┐  │
│  │ Daily meditation  │  │
│  │ [Progress: 60%]   │  │
│  └───────────────────┘  │
│                         │
│               [FAB +]   │
└─────────────────────────┘
    [Bottom Nav Bar]
```

### Habits Overview Screen
```
┌─────────────────────────┐
│  Habits                 │
│                         │
│  ┌─────┐  ┌─────┐      │
│  │ 🏃  │  │ 🚭  │      │ ← Grid/List
│  │ 15  │  │ 42  │      │   User emoji
│  │days │  │days │      │
│  └─────┘  └─────┘      │
│  ┌─────┐  ┌─────┐      │
│  │ 📚  │  │ 💧  │      │
│  │  7  │  │ 91  │      │
│  │days │  │days │      │
│  └─────┘  └─────┘      │
│                         │
│               [FAB +]   │
└─────────────────────────┘
    [Bottom Nav Bar]
```

### Habit Detail Screen
```
┌─────────────────────────┐
│  [←] 🏃 Running         │ ← User emoji
│                         │
│  ┌───────────────────┐  │
│  │   Current Streak  │  │
│  │       15          │  │ ← Large number
│  │       days        │  │
│  │ Longest: 30 days  │  │
│  └───────────────────┘  │
│                         │
│  [icon] Calendar        │ ← Visual calendar
│  [Mon][Tue][Wed]...     │
│  [✓] [✓] [✓] ...        │
│                         │
│  [icon] Statistics      │
│  • Success rate: 95%    │
│  • Total days: 120      │
│  • Avg streak: 18       │
│                         │
│  [icon] Milestones      │
│  [check] 7 days         │
│  [check] 30 days        │
│  [lock] 90 days         │
│                         │
│  [Check In Today]       │ ← Primary button
└─────────────────────────┘
```

---

## Iconography Strategy

### Use Icon Libraries (NOT Emojis) For:

#### Bottom Navigation
- **Home**: `flower` (MaterialCommunityIcons) or `home` (Ionicons)
- **Journal**: `book-outline` (Ionicons) or `notebook` (Feather)
- **Goals**: `spa` (MaterialIcons) or `sprout` (MaterialCommunityIcons)
- **Habits**: `trending-up` (Feather) or `chart-line-variant` (MaterialCommunityIcons)

#### Action Icons
- **Add**: `add` or `plus` (Ionicons)
- **Edit**: `create-outline` (Ionicons) or `edit-2` (Feather)
- **Delete**: `trash-outline` (Ionicons) or `trash-2` (Feather)
- **Search**: `search` (Ionicons/Feather)
- **Settings**: `settings-outline` (Ionicons) or `settings` (Feather)
- **Back**: `arrow-back` (Ionicons) or `arrow-left` (Feather)
- **Check**: `checkmark` (Ionicons) or `check` (Feather)
- **Close**: `close` (Ionicons) or `x` (Feather)

#### Goal Status Icons (Floral Growth Metaphor)
- **Planned**: `seed` or `sprout` (MaterialCommunityIcons)
- **Ongoing**: `leaf` or `flower-outline` (MaterialCommunityIcons)
- **Complete**: `flower` or `flower-tulip` (MaterialCommunityIcons)

#### Feature Icons (Botanical Theme)
- **Calendar**: `calendar-outline` (Ionicons)
- **Photo**: `camera-outline` (Ionicons) or `image` (Feather)
- **Export**: `share-outline` (Ionicons) or `download` (Feather)
- **Milestone**: `trophy-outline` (Ionicons) or `award` (Feather)
- **Statistics**: `stats-chart-outline` (Ionicons) or `bar-chart-2` (Feather)
- **Time**: `time-outline` (Ionicons) or `clock` (Feather)

#### Decorative Floral Elements
- **Accent**: `flower-poppy` (MaterialCommunityIcons)
- **Growth**: `sprout-outline` (MaterialCommunityIcons)
- **Success**: `flower-tulip` (MaterialCommunityIcons)
- **Nature**: `leaf` (MaterialCommunityIcons)

### Use Emojis ONLY For:
1. **Journal mood selection** (user picks their mood: 😊 😢 😐 😡 😄 etc.)
2. **Habit icons** (user selects emoji when creating habit: 🏃 📚 💧 🚭 etc.)

### Icon Libraries to Use:
- **Ionicons**: Primary icon set (clean, modern, comprehensive)
- **MaterialCommunityIcons**: Floral/botanical icons and Material Design extras
- **Feather**: Minimalist supplementary icons

---

## Animation Timings

```typescript
export const animations = {
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
} as const;

// Spring config for organic, flowing gestures
export const springConfig = {
  damping: 15,
  mass: 1,
  stiffness: 120,
};
```

---

## Interaction States

### Buttons
- **Default**: Normal appearance
- **Hover**: N/A (mobile)
- **Pressed**: Scale 0.95, slight opacity change
- **Disabled**: 38% opacity, no interaction

### Cards
- **Default**: Normal elevation
- **Pressed**: Scale 0.98, increased elevation
- **Selected**: Border or botanical tint overlay

### Inputs
- **Default**: Outline color
- **Focus**: Primary color outline (sage green)
- **Error**: Error color outline + message below
- **Disabled**: Reduced opacity

---

## Empty States

### Journal Empty
```
┌─────────────────────────┐
│                         │
│      [journal icon]     │ ← Large icon (NOT emoji)
│                         │
│  Start Your Journey     │ ← Headline
│                         │
│  Capture your thoughts  │ ← Body text
│  and reflect on your    │
│  personal growth        │
│                         │
│  [Create First Entry]   │ ← Primary button
│                         │
└─────────────────────────┘
```

### Goals Empty
```
Similar pattern with:
- Icon: [sprout/growth icon]
- Title: "Plant Your Goals"
- Description: "Define your aspirations..."
```

### Habits Empty
```
Similar pattern with:
- Icon: [trending-up icon]
- Title: "Build Better Habits"
- Description: "Track positive changes..."
```

---

## Loading States

### Skeleton Screens
- Use for lists while loading
- Shimmer animation (1200ms)
- Match approximate content size
- Botanical-tinted background (surfaceVariant)

### Spinners
- Use for short operations (<2s)
- Center of screen or within button
- Primary color (sage green)

### Progress Bars
- Use for operations with progress
- Show percentage when possible
- Use primary color

---

## Error States

### Inline Errors (Forms)
```typescript
{
  color: colors.error,
  fontSize: 12,
  marginTop: 4,
  marginLeft: 16,
}
```

### Full Screen Error
```
┌─────────────────────────┐
│                         │
│   [alert-circle icon]   │ ← Icon (NOT emoji)
│                         │
│  Something went wrong   │
│                         │
│  [Error message here]   │
│                         │
│  [Try Again]            │
│                         │
└─────────────────────────┘
```

---

## Accessibility

### Minimum Requirements
- Touch targets: 48x48dp minimum
- Color contrast: 4.5:1 for body text, 3:1 for large text
- Screen reader labels on interactive elements
- Focus indicators visible
- Botanical colors tested for sufficient contrast

### Implementation
```typescript
<TouchableOpacity
  accessible={true}
  accessibilityLabel="Add new journal entry"
  accessibilityRole="button"
  accessibilityHint="Opens journal editor"
>
  {/* Content */}
</TouchableOpacity>
```

---

## Best Practices for Flourish

### Do's
- Use icon libraries for UI elements
- Reserve emojis for user-selected content only (mood, habits)
- Maintain botanical color palette consistently
- Use floral metaphors for growth (seed → plant → flower)
- Provide immediate feedback for actions
- Show loading states for async operations
- Test botanical colors in both light and dark modes
- Use organic, flowing animations
- Include subtle floral accents sparingly

### Don'ts
- Don't overuse emojis in the UI
- Don't stray from the botanical color palette
- Don't make touch targets too small
- Don't hide important actions in menus
- Don't use vague error messages
- Don't animate unnecessarily
- Don't break platform conventions
- Don't sacrifice performance for aesthetics
- Don't overwhelm with too many floral decorations

---

## Floral Accent Guidelines

### Where to Use Botanical Accents
- Onboarding screens (welcoming illustrations)
- Empty states (encouraging growth metaphors)
- Achievement celebrations (blooming animations)
- Loading states (growing/sprouting animations)
- Success messages (flourishing feedback)

### Where NOT to Use Accents
- Dense information areas
- Forms and inputs
- Navigation elements
- Critical error states
- Data visualization

---

*Use these guidelines as your design system reference throughout development of Flourish!*
