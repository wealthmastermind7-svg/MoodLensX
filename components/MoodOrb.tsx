import React, { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";

interface MoodOrbProps {
  color: string;
  size: number;
  initialX: number;
  initialY: number;
  delay?: number;
}

export function MoodOrb({
  color,
  size,
  initialX,
  initialY,
  delay = 0,
}: MoodOrbProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const driftDuration = 4000 + Math.random() * 2000;
    const driftRange = 30 + Math.random() * 20;

    opacity.value = withDelay(
      delay,
      withTiming(0.4 + Math.random() * 0.2, { duration: 1000 })
    );

    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.85, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      )
    );

    translateX.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(driftRange, {
            duration: driftDuration,
            easing: Easing.inOut(Easing.ease),
          }),
          withTiming(-driftRange, {
            duration: driftDuration,
            easing: Easing.inOut(Easing.ease),
          })
        ),
        -1,
        true
      )
    );

    translateY.value = withDelay(
      delay + 500,
      withRepeat(
        withSequence(
          withTiming(-driftRange * 0.7, {
            duration: driftDuration * 1.2,
            easing: Easing.inOut(Easing.ease),
          }),
          withTiming(driftRange * 0.7, {
            duration: driftDuration * 1.2,
            easing: Easing.inOut(Easing.ease),
          })
        ),
        -1,
        true
      )
    );
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.orb,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          left: initialX - size / 2,
          top: initialY - size / 2,
          shadowColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  orb: {
    position: "absolute",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
  },
});
