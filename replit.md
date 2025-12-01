# MoodLensX

A cinematic Expo mobile application that visualizes your calendar events through the lens of emotion. Each event is analyzed for sentiment and displayed as glowing "mood blocks" in a beautiful, aurora-themed timeline interface.

## Overview

MoodLensX transforms your daily calendar into an immersive mood visualization experience with:
- **60fps animations** using React Native Reanimated 3
- **Cinematic dark aurora UI** with neon purple and mint-turquoise accents
- **Floating mood orbs** that drift across screens with multi-layer parallax
- **AI-powered sentiment analysis** to classify events into mood categories
- **Press-and-hold shimmer effects** with haptic feedback

## Current State

**Frontend Prototype** - Fully functional with mock calendar data and mood visualization. Ready for Google Calendar and AI integration.

## Project Architecture

### Stack
- **Framework**: Expo SDK 51+ with React Native
- **Navigation**: React Navigation 7+ (Stack Navigator)
- **Animations**: React Native Reanimated 3
- **Styling**: StyleSheet with custom theme system
- **Haptics**: expo-haptics for tactile feedback

### Directory Structure
```
/
├── App.tsx                    # Root app with ErrorBoundary
├── navigation/
│   ├── AppStackNavigator.tsx  # Main navigation stack
│   └── screenOptions.ts       # Common screen options
├── screens/
│   ├── HomeScreen.tsx         # Landing with animated orbs
│   ├── TimelineScreen.tsx     # Horizontal mood timeline
│   └── EventDetailScreen.tsx  # Event expansion modal
├── components/
│   ├── MoodOrb.tsx           # Floating animated spheres
│   ├── MoodBlock.tsx         # Event cards with mood colors
│   ├── EmotionReel.tsx       # Animated mood visualization
│   ├── HeaderTitle.tsx       # Custom header component
│   ├── ErrorBoundary.tsx     # App crash handler
│   ├── ErrorFallback.tsx     # Crash recovery UI
│   └── [Helper components]   # ThemedText, ThemedView, etc.
├── constants/
│   └── theme.ts              # Colors, spacing, typography
├── hooks/
│   └── useScreenInsets.ts    # Safe area handling
└── assets/images/            # App icons and splash
```

## Design System

### Mood Color Mapping
| Mood    | Color Code | Description |
|---------|------------|-------------|
| Joy     | #FCD34D    | Yellow      |
| Calm    | #3B82F6    | Blue        |
| Focus   | #10B981    | Green       |
| Stress  | #EF4444    | Red         |
| Unknown | #7D2EFF    | Purple      |

### UI Colors
- **Background Root**: #00010F (super-dark aurora)
- **Primary Accent**: #7D2EFF (neon purple)
- **Secondary Accent**: #00FFE0 (mint-turquoise)

## User Preferences

- Dark theme only (cinematic aesthetic)
- No emojis in the app
- 60fps animations throughout
- Haptic feedback on interactions

## Recent Changes

- **Dec 1, 2025**: Initial prototype created
  - Home screen with animated title and mood orbs
  - Timeline screen with horizontal scrolling mood blocks
  - Event detail modal with blur backdrop and emotion reel
  - Custom app icon generated

## Next Phase: Backend Integration

1. **Google Calendar API**
   - Each user connects their own Google account
   - Fetch events for selected date
   - Parse event title, description, time

2. **AI Sentiment Analysis**
   - Use OpenAI chat completions for mood classification
   - Analyze event text to determine mood category
   - Calculate mood intensity score (0-1)

3. **Data Flow**
   - User opens Timeline → Fetch today's events
   - For each event → Run sentiment analysis
   - Display as mood-colored blocks
