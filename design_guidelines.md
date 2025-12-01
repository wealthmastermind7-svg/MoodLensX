# MoodLensX Design Guidelines

## Design System

### Visual Design & Atmosphere
- **Super-dark aurora base**: #00010F (primary background)
- **Neon purple**: #7D2EFF (primary accent, unknown mood)
- **Mint-turquoise glow**: #00FFE0 (secondary accent)
- **Soft noise film grain layer** over the entire UI
- **Floating "mood orbs"** drifting slowly across all screens with multi-layer depth parallax

### Typography
- **Primary font**: Space Grotesk Black, oversized for headings
- **Emotion blocks**: Space Grotesk ExtraBold for mood tags
- **Cinematic scale**: Large, bold typography throughout

### Mood Color Mapping
- Joy: #FCD34D (yellow)
- Calm: #3B82F6 (blue)
- Focus: #10B981 (green)
- Stress: #EF4444 (red)
- Unknown: #7D2EFF (purple)

### Motion & Effects (All 60fps using Reanimated 3)
- Soft parallax on timeline cards with depth layers
- Glow orbs drifting with multi-layer depth
- Mood blocks popping with z-depth on interaction
- Expansion animation with Gaussian blur backdrop
- Shimmer gradient passing over mood blocks
- Neon rim lights on focused events
- Press-and-hold triggers haptic feedback

## Authentication
**No authentication required** - This is a single-user utility app with local data storage. However, include a **Settings/Profile screen** with:
- User-customizable avatar (generate 1 preset cinematic neon-themed avatar)
- Display name field
- App preferences (theme toggles if any, notification settings)

## Navigation Architecture

### Root Navigation: Stack-Only
- Linear flow suitable for timeline-based navigation
- No tab bar or drawer needed
- Gesture-based navigation with cinematic transitions

### Navigation Stack
1. Home Screen (entry point)
2. Mood Timeline Screen (main feature)
3. Event Expansion Screen (modal presentation with blur)

## Screen Specifications

### Home Screen
**Purpose**: Entry point with cinematic introduction

**Layout**:
- **Header**: None (full-screen immersive experience)
- **Main Content**: Centered vertical layout, non-scrollable
  - Giant neon "MoodLensX" title (Space Grotesk Black, oversized)
  - Animated aurora gradient background
  - Floating mood orbs drifting behind all UI elements
  - Primary CTA button: "View Today's Mood Timeline"
- **Safe Area Insets**: 
  - Top: insets.top + Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

**Components**:
- AuroraGradient (animated background)
- MoodOrb (multiple floating instances)
- NeonHeading (app title)
- Primary action button with neon glow

### Mood Timeline Screen
**Purpose**: Horizontal scrollable timeline of daily events as mood blocks

**Layout**:
- **Header**: Transparent, minimal
  - Left: Back button with neon accent
  - Center: Date display
- **Main Content**: Horizontal scrollable timeline with parallax
  - TimelineRail component with 60fps smooth scrolling
  - Each event rendered as a MoodBlock
  - Multi-layer parallax on scroll
- **Safe Area Insets**:
  - Top: headerHeight + Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

**Components**:
- TimelineRail (horizontal scrollable container)
- MoodBlock (event cards with mood-based colors)
- Floating mood orbs in background

**Interactions**:
- Horizontal scroll with momentum and parallax
- Press-and-hold on MoodBlock triggers shimmer + haptic feedback
- Tap opens Event Expansion Screen

### Event Expansion Screen
**Purpose**: Full event details with cinematic presentation

**Layout**:
- **Presentation**: Native modal (slide-up transition)
- **Header**: Custom with close button (X icon, top-right)
- **Main Content**: Scrollable form-like layout
  - Event title (large, bold)
  - Mood tag with corresponding color
  - Mood intensity visualization bar
  - Event time and details
  - Emotion reel preview (expo-av looping visualization)
  - Aurora gradient border around entire modal
- **Safe Area Insets**:
  - All edges: Spacing.xl (modal presentation)

**Components**:
- BlurBackdrop (Gaussian blur behind modal)
- NeonHeading (event title)
- Mood intensity bar with animated fill
- ReelModal (expo-av emotion visualization)
- Aurora gradient border effect

**Visual Effects**:
- Blur background content behind modal
- Scale-up animation on entry
- Aurora gradient animated border
- Neon glow on mood elements

## Component Library (/packages/ui)

### Required Components
1. **MoodOrb**: Floating animated neon spheres, multi-layer parallax
2. **MoodBlock**: Event card with mood color, neon rim light, soft expanding glow
3. **TimelineRail**: Horizontal timeline scroll container with parallax
4. **ReelModal**: expo-av emotion reel viewer with looping animations
5. **NeonHeading**: Typography component with glow effects
6. **AuroraGradient**: Animated gradient background component
7. **BlurBackdrop**: Gaussian blur overlay for modals

### Component Visual Feedback
- **All touchable elements**: Visual feedback on press (scale, glow intensification)
- **Floating buttons**: NO drop shadows (flat design with neon accents)
- **Cards/blocks**: Neon rim lights, subtle inner glow
- **Shimmer effect**: Animated gradient passing over elements on press-and-hold

## Assets & Media

### Critical Assets
1. **Preset neon avatar**: Generate 1 cinematic neon-themed avatar option for user profile
2. **Emotion reels**: Looping animated visualizations for each mood type (joy, calm, focus, stress, unknown)
   - Abstract neon shapes morphing
   - Color-coded to mood palette
   - Short loops (3-5 seconds)
   - Use expo-av for playback

### Icons
- Use Feather icons from @expo/vector-icons
- Apply neon glow effects to icons
- NO emojis anywhere in the app

### Film Grain
- Subtle noise texture overlay across entire app
- Low opacity (5-10%)
- Enhances cinematic aesthetic

## Accessibility
- High contrast between neon colors and dark background
- Large touch targets for all interactive elements (minimum 44x44)
- Haptic feedback for press-and-hold interactions
- Screen reader support for all text content
- Animation can be reduced via system preferences (respect prefers-reduced-motion)