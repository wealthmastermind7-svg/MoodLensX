import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Dimensions } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
  Easing,
  FadeIn,
  SlideInDown,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { EmotionReel } from "@/components/EmotionReel";
import { Colors, Spacing, BorderRadius, MoodColors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

const { width } = Dimensions.get("window");

type EventDetailScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, "EventDetail">;
  route: RouteProp<AppStackParamList, "EventDetail">;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function EventDetailScreen({
  navigation,
  route,
}: EventDetailScreenProps) {
  const { title, mood, moodScore, startTime, endTime, description } =
    route.params;
  const insets = useSafeAreaInsets();
  const moodColor = MoodColors[mood];

  const borderGlow = useSharedValue(0);
  const intensityBar = useSharedValue(0);
  const closeScale = useSharedValue(1);

  useEffect(() => {
    borderGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    intensityBar.value = withTiming(moodScore, {
      duration: 1000,
      easing: Easing.out(Easing.cubic),
    });
  }, [moodScore]);

  const borderStyle = useAnimatedStyle(() => ({
    shadowRadius: interpolate(borderGlow.value, [0.5, 1], [10, 25]),
    shadowOpacity: interpolate(borderGlow.value, [0.5, 1], [0.5, 0.9]),
  }));

  const intensityStyle = useAnimatedStyle(() => ({
    width: `${intensityBar.value * 100}%`,
  }));

  const closeButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: closeScale.value }],
  }));

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.goBack();
  };

  const handleClosePressIn = () => {
    closeScale.value = withSpring(0.9, { damping: 15 });
  };

  const handleClosePressOut = () => {
    closeScale.value = withSpring(1, { damping: 15 });
  };

  const getMoodLabel = () => {
    const labels = {
      joy: "Joyful",
      calm: "Calm",
      focus: "Focused",
      stress: "Stressful",
      unknown: "Neutral",
    };
    return labels[mood];
  };

  return (
    <View style={styles.container}>
      <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFillObject} />

      <LinearGradient
        colors={["transparent", `${moodColor}15`, "transparent"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      <Animated.View
        entering={SlideInDown.springify().damping(15)}
        style={[
          styles.modal,
          borderStyle,
          {
            marginTop: insets.top + Spacing["3xl"],
            marginBottom: insets.bottom + Spacing.xl,
            shadowColor: moodColor,
          },
        ]}
      >
        <LinearGradient
          colors={[Colors.dark.backgroundSecondary, Colors.dark.backgroundDefault]}
          style={styles.modalGradient}
        >
          <AnimatedPressable
            onPress={handleClose}
            onPressIn={handleClosePressIn}
            onPressOut={handleClosePressOut}
            style={[styles.closeButton, closeButtonStyle]}
          >
            <Feather name="x" size={24} color={Colors.dark.text} />
          </AnimatedPressable>

          <View style={styles.content}>
            <Animated.View entering={FadeIn.delay(200)} style={styles.header}>
              <View style={[styles.moodBadge, { backgroundColor: moodColor }]}>
                <ThemedText style={styles.moodBadgeText}>
                  {getMoodLabel()}
                </ThemedText>
              </View>
              <ThemedText style={styles.title}>{title}</ThemedText>
              <View style={styles.timeContainer}>
                <Feather name="clock" size={14} color={Colors.dark.text} />
                <ThemedText style={styles.timeText}>
                  {startTime} - {endTime}
                </ThemedText>
              </View>
            </Animated.View>

            <Animated.View
              entering={FadeIn.delay(400)}
              style={styles.intensityContainer}
            >
              <View style={styles.intensityHeader}>
                <ThemedText style={styles.intensityLabel}>
                  Mood Intensity
                </ThemedText>
                <ThemedText style={styles.intensityValue}>
                  {Math.round(moodScore * 100)}%
                </ThemedText>
              </View>
              <View style={styles.intensityBarBackground}>
                <Animated.View
                  style={[
                    styles.intensityBarFill,
                    { backgroundColor: moodColor },
                    intensityStyle,
                  ]}
                />
              </View>
            </Animated.View>

            <Animated.View
              entering={FadeIn.delay(600)}
              style={styles.descriptionContainer}
            >
              <ThemedText style={styles.descriptionLabel}>Details</ThemedText>
              <ThemedText style={styles.description}>{description}</ThemedText>
            </Animated.View>

            <Animated.View entering={FadeIn.delay(800)} style={styles.reelContainer}>
              <ThemedText style={styles.reelLabel}>Emotion Visualization</ThemedText>
              <EmotionReel mood={mood} />
            </Animated.View>
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modal: {
    flex: 1,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius["2xl"],
    overflow: "hidden",
    shadowOffset: { width: 0, height: 0 },
  },
  modalGradient: {
    flex: 1,
  },
  closeButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
    paddingTop: Spacing["4xl"],
  },
  header: {
    marginBottom: Spacing["2xl"],
  },
  moodBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  moodBadgeText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.dark.text,
    marginBottom: Spacing.md,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  timeText: {
    fontSize: 14,
    color: Colors.dark.text,
    opacity: 0.7,
  },
  intensityContainer: {
    marginBottom: Spacing["2xl"],
  },
  intensityHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  intensityLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.dark.text,
    opacity: 0.7,
  },
  intensityValue: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.dark.text,
  },
  intensityBarBackground: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  intensityBarFill: {
    height: "100%",
    borderRadius: BorderRadius.full,
  },
  descriptionContainer: {
    marginBottom: Spacing["2xl"],
  },
  descriptionLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.dark.text,
    opacity: 0.7,
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: 16,
    color: Colors.dark.text,
    opacity: 0.9,
  },
  reelContainer: {
    flex: 1,
  },
  reelLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.dark.text,
    opacity: 0.7,
    marginBottom: Spacing.lg,
  },
});
