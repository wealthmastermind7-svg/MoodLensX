import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  interpolate,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import { MoodColors, BorderRadius } from "@/constants/theme";

const { width } = Dimensions.get("window");

type MoodType = "joy" | "calm" | "focus" | "stress" | "unknown";

interface EmotionReelProps {
  mood: MoodType;
}

export function EmotionReel({ mood }: EmotionReelProps) {
  const moodColor = MoodColors[mood];

  const orb1Scale = useSharedValue(0.5);
  const orb1X = useSharedValue(0);
  const orb1Y = useSharedValue(0);

  const orb2Scale = useSharedValue(0.3);
  const orb2X = useSharedValue(0);
  const orb2Y = useSharedValue(0);

  const orb3Scale = useSharedValue(0.4);
  const orb3X = useSharedValue(0);
  const orb3Y = useSharedValue(0);

  const wavePhase = useSharedValue(0);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    const duration = getMoodDuration(mood);

    orb1Scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.5, { duration, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    orb1X.value = withRepeat(
      withSequence(
        withTiming(50, { duration: duration * 1.2, easing: Easing.inOut(Easing.ease) }),
        withTiming(-50, { duration: duration * 1.2, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    orb1Y.value = withDelay(
      200,
      withRepeat(
        withSequence(
          withTiming(-30, { duration, easing: Easing.inOut(Easing.ease) }),
          withTiming(30, { duration, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb2Scale.value = withDelay(
      300,
      withRepeat(
        withSequence(
          withTiming(0.7, { duration: duration * 0.8, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.3, { duration: duration * 0.8, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb2X.value = withDelay(
      300,
      withRepeat(
        withSequence(
          withTiming(-40, { duration, easing: Easing.inOut(Easing.ease) }),
          withTiming(40, { duration, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb2Y.value = withDelay(
      500,
      withRepeat(
        withSequence(
          withTiming(40, { duration: duration * 1.1, easing: Easing.inOut(Easing.ease) }),
          withTiming(-40, { duration: duration * 1.1, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb3Scale.value = withDelay(
      600,
      withRepeat(
        withSequence(
          withTiming(0.8, { duration: duration * 0.9, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.4, { duration: duration * 0.9, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb3X.value = withDelay(
      600,
      withRepeat(
        withSequence(
          withTiming(30, { duration: duration * 1.3, easing: Easing.inOut(Easing.ease) }),
          withTiming(-30, { duration: duration * 1.3, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    orb3Y.value = withRepeat(
      withSequence(
        withTiming(-50, { duration, easing: Easing.inOut(Easing.ease) }),
        withTiming(50, { duration, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    wavePhase.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );

    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [mood]);

  const getMoodDuration = (m: MoodType): number => {
    const durations: Record<MoodType, number> = {
      joy: 1500,
      calm: 3000,
      focus: 2000,
      stress: 800,
      unknown: 2500,
    };
    return durations[m];
  };

  const getSecondaryColor = (m: MoodType): string => {
    const colors: Record<MoodType, string> = {
      joy: "#FF9F43",
      calm: "#00D2D3",
      focus: "#54A0FF",
      stress: "#FF6B6B",
      unknown: "#5F27CD",
    };
    return colors[m];
  };

  const orb1Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: orb1X.value },
      { translateY: orb1Y.value },
      { scale: orb1Scale.value },
    ],
    opacity: interpolate(orb1Scale.value, [0.5, 1], [0.4, 0.8]),
  }));

  const orb2Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: orb2X.value },
      { translateY: orb2Y.value },
      { scale: orb2Scale.value },
    ],
    opacity: interpolate(orb2Scale.value, [0.3, 0.7], [0.3, 0.7]),
  }));

  const orb3Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: orb3X.value },
      { translateY: orb3Y.value },
      { scale: orb3Scale.value },
    ],
    opacity: interpolate(orb3Scale.value, [0.4, 0.8], [0.35, 0.75]),
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: interpolate(pulseScale.value, [1, 1.1], [0.2, 0.4]),
  }));

  const secondaryColor = getSecondaryColor(mood);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["transparent", `${moodColor}10`, "transparent"]}
        style={StyleSheet.absoluteFillObject}
      />

      <Animated.View
        style={[
          styles.pulseRing,
          { borderColor: moodColor },
          pulseStyle,
        ]}
      />

      <Animated.View
        style={[
          styles.orb,
          styles.orb1,
          { backgroundColor: moodColor, shadowColor: moodColor },
          orb1Style,
        ]}
      />

      <Animated.View
        style={[
          styles.orb,
          styles.orb2,
          { backgroundColor: secondaryColor, shadowColor: secondaryColor },
          orb2Style,
        ]}
      />

      <Animated.View
        style={[
          styles.orb,
          styles.orb3,
          { backgroundColor: moodColor, shadowColor: moodColor },
          orb3Style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 150,
    borderRadius: BorderRadius.xl,
    backgroundColor: "rgba(255,255,255,0.03)",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
  },
  orb: {
    position: "absolute",
    borderRadius: 100,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  orb1: {
    width: 80,
    height: 80,
  },
  orb2: {
    width: 50,
    height: 50,
  },
  orb3: {
    width: 60,
    height: 60,
  },
});
