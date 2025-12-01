# MoodLensX

A cinematic Expo mobile application that visualizes your calendar events through the lens of emotion. Each event is analyzed for sentiment and displayed as glowing "mood blocks" in a beautiful, aurora-themed timeline interface.

## Overview

MoodLensX transforms your daily calendar into an immersive mood visualization experience with:
- **60fps animations** using React Native Reanimated 3
- **Cinematic dark aurora UI** with neon purple and mint-turquoise accents
- **Floating mood orbs** that drift across screens with multi-layer parallax
- **Keyword-based sentiment analysis** to classify events into mood categories
- **Press-and-hold shimmer effects** with haptic feedback
- **Google Calendar integration** for personal event fetching

## Current State

**Fully Functional Prototype** - Works with demo data out of the box. Can optionally connect to Google Calendar with OAuth setup.

## Project Architecture

### Stack
- **Framework**: Expo SDK 51+ with React Native
- **Navigation**: React Navigation 7+ (Stack Navigator)
- **Animations**: React Native Reanimated 3
- **Styling**: StyleSheet with custom theme system
- **Haptics**: expo-haptics for tactile feedback
- **Auth**: expo-auth-session for Google OAuth

### Directory Structure
```
/
├── App.tsx                    # Root app with ErrorBoundary
├── navigation/
│   ├── AppStackNavigator.tsx  # Main navigation stack
│   └── screenOptions.ts       # Common screen options
├── screens/
│   ├── HomeScreen.tsx         # Landing with animated orbs + OAuth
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

## Features

### Home Screen
- Animated "MoodLensX" title with pulsing glow effect
- Floating mood orbs drifting with parallax
- Optional "Connect Google Calendar" button
- "View Demo Timeline" / "View Your Mood Timeline" button

### Timeline Screen
- Current date display with event count
- Mood filter chips (All, Joy, Calm, Focus, Stress, Unknown)
- Horizontal scrolling timeline with snap-to-card
- Mood blocks with:
  - Mood-colored accent bar
  - Icon based on mood type
  - Event title and description
  - Mood intensity progress bar
  - Press-and-hold shimmer effect

### Event Detail Screen
- Modal presentation with blur backdrop
- Large mood badge with event title
- Time display
- Mood intensity bar with animation
- Full event description
- Animated emotion reel visualization

## Mood Color Mapping
| Mood    | Color   | Icon        |
|---------|---------|-------------|
| Joy     | #FCD34D | sun         |
| Calm    | #3B82F6 | droplet     |
| Focus   | #10B981 | target      |
| Stress  | #EF4444 | zap         |
| Unknown | #7D2EFF | help-circle |

## UI Colors
- **Background Root**: #00010F (super-dark aurora)
- **Primary Accent**: #7D2EFF (neon purple)
- **Secondary Accent**: #00FFE0 (mint-turquoise)

## Google Calendar Integration

To enable real calendar data:

1. Create a Google Cloud project
2. Enable the Google Calendar API
3. Create OAuth 2.0 credentials (Web application type)
4. Add the Replit redirect URI to authorized redirect URIs
5. Set `EXPO_PUBLIC_GOOGLE_CLIENT_ID` environment variable

Without credentials, the app works perfectly with demo events.

## Sentiment Analysis

Events are analyzed using keyword matching:
- **Joy**: party, celebration, friends, vacation, fun, etc.
- **Calm**: meditation, yoga, relax, peaceful, etc.
- **Focus**: work, meeting, project, deadline, etc.
- **Stress**: urgent, emergency, critical, exam, etc.

The mood score (0-1) is calculated based on keyword matches.

## Recent Changes

- **Dec 1, 2025**: Initial build
  - Complete UI with 3 screens
  - Google Calendar OAuth integration
  - Keyword-based sentiment analysis
  - Custom app icon
  - Full animation system

## User Preferences

- Dark theme only (cinematic aesthetic)
- No emojis in the app
- 60fps animations throughout
- Haptic feedback on interactions
