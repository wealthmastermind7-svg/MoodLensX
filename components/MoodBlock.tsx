import React, { useCallback } from "react";
import { View, StyleSheet, Dimensions, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
  Extrapolation,
  SharedValue,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, MoodColors } from "@/constants/theme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.75;

type MoodType = "joy" | "calm" | "focus" | "stress" | "unknown";

interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  description: string;
  mood: MoodType;
  moodScore: number;
}

interface MoodBlockProps {
  event: CalendarEvent;
  index: number;
  scrollX: SharedValue<number>;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function MoodBlock({ event, index, scrollX, onPress }: MoodBlockProps) {
  const moodColor = MoodColors[event.mood];
  const scale = useSharedValue(1);
  const shimmer = useSharedValue(0);
  const isLongPressing = useSharedValue(false);

  const triggerHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  }, []);

  const triggerPress = useCallback(() => {
    onPress();
  }, [onPress]);

  const longPressGesture = Gesture.LongPress()
    .minDuration(300)
    .onStart(() => {
      isLongPressing.value = true;
      runOnJS(triggerHaptic)();
      shimmer.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 800 }),
          withTiming(0, { duration: 800 })
        ),
        -1,
        false
      );
    })
    .onEnd(() => {
      isLongPressing.value = false;
      shimmer.value = withTiming(0, { duration: 300 });
    });

  const tapGesture = Gesture.Tap()
    .onStart(() => {
      scale.value = withSpring(0.95, { damping: 15 });
    })
    .onEnd(() => {
      scale.value = withSpring(1, { damping: 15 });
      runOnJS(triggerPress)();
    });

  const composedGesture = Gesture.Exclusive(longPressGesture, tapGesture);

  const cardAnimatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (CARD_WIDTH + Spacing.lg),
      index * (CARD_WIDTH + Spacing.lg),
      (index + 1) * (CARD_WIDTH + Spacing.lg),
    ];

    const scaleValue = interpolate(
      scrollX.value,
      inputRange,
      [0.9, 1, 0.9],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [20, 0, 20],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { scale: scale.value * scaleValue },
        { translateY },
      ],
    };
  });

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.3, 0.8]),
    transform: [{ scale: interpolate(shimmer.value, [0, 1], [1, 1.05]) }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmer.value,
    transform: [
      { translateX: interpolate(shimmer.value, [0, 1], [-CARD_WIDTH, CARD_WIDTH]) },
    ],
  }));

  const getMoodIcon = (): keyof typeof Feather.glyphMap => {
    const icons: Record<MoodType, keyof typeof Feather.glyphMap> = {
      joy: "sun",
      calm: "droplet",
      focus: "target",
      stress: "zap",
      unknown: "help-circle",
    };
    return icons[event.mood];
  };

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View style={[styles.container, cardAnimatedStyle]}>
        <Animated.View
          style={[
            styles.glowBackground,
            { backgroundColor: moodColor },
            glowAnimatedStyle,
          ]}
        />

        <LinearGradient
          colors={[Colors.dark.backgroundSecondary, Colors.dark.backgroundDefault]}
          style={styles.card}
        >
          <View style={[styles.moodIndicator, { backgroundColor: moodColor }]} />

          <Animated.View style={[styles.shimmerOverlay, shimmerStyle]}>
            <LinearGradient
              colors={["transparent", `${moodColor}40`, "transparent"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={StyleSheet.absoluteFillObject}
            />
          </Animated.View>

          <View style={styles.header}>
            <View style={[styles.iconContainer, { backgroundColor: `${moodColor}30` }]}>
              <Feather name={getMoodIcon()} size={20} color={moodColor} />
            </View>
            <ThemedText style={styles.time}>{event.startTime}</ThemedText>
          </View>

          <ThemedText style={styles.title} numberOfLines={2}>
            {event.title}
          </ThemedText>

          <ThemedText style={styles.description} numberOfLines={2}>
            {event.description}
          </ThemedText>

          <View style={styles.footer}>
            <View style={styles.moodScoreContainer}>
              <View style={styles.moodScoreBar}>
                <View
                  style={[
                    styles.moodScoreFill,
                    {
                      backgroundColor: moodColor,
                      width: `${event.moodScore * 100}%`,
                    },
                  ]}
                />
              </View>
              <ThemedText style={styles.moodScoreText}>
                {Math.round(event.moodScore * 100)}%
              </ThemedText>
            </View>
            <View style={[styles.moodBadge, { backgroundColor: `${moodColor}30` }]}>
              <ThemedText style={[styles.moodBadgeText, { color: moodColor }]}>
                {event.mood.charAt(0).toUpperCase() + event.mood.slice(1)}
              </ThemedText>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: 280,
  },
  glowBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius["2xl"],
    opacity: 0.3,
  },
  card: {
    flex: 1,
    borderRadius: BorderRadius["2xl"],
    padding: Spacing.xl,
    overflow: "hidden",
  },
  moodIndicator: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: BorderRadius["2xl"],
    borderBottomLeftRadius: BorderRadius["2xl"],
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius["2xl"],
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  time: {
    fontSize: 14,
    color: Colors.dark.text,
    opacity: 0.6,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.dark.text,
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: 14,
    color: Colors.dark.text,
    opacity: 0.7,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.lg,
  },
  moodScoreContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginRight: Spacing.md,
  },
  moodScoreBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  moodScoreFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  moodScoreText: {
    fontSize: 12,
    color: Colors.dark.text,
    opacity: 0.6,
  },
  moodBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  moodBadgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
