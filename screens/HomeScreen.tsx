import React, { useEffect } from "react";
import { View, StyleSheet, Pressable, Dimensions } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withTiming,
  withSequence,
  interpolate,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { MoodOrb } from "@/components/MoodOrb";
import { Colors, Spacing, BorderRadius, MoodColors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

const { width, height } = Dimensions.get("window");

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, "Home">;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const buttonScale = useSharedValue(1);
  const titleGlow = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);

  useEffect(() => {
    titleGlow.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    subtitleOpacity.value = withTiming(1, { duration: 1500 });
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    textShadowRadius: interpolate(titleGlow.value, [0, 1], [10, 30]),
    textShadowColor: Colors.dark.link,
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Timeline");
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#00010F", "#0A0520", "#150830", "#0A0520", "#00010F"]}
        locations={[0, 0.3, 0.5, 0.7, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      <MoodOrb
        color={MoodColors.joy}
        size={120}
        initialX={width * 0.1}
        initialY={height * 0.2}
        delay={0}
      />
      <MoodOrb
        color={MoodColors.calm}
        size={80}
        initialX={width * 0.7}
        initialY={height * 0.15}
        delay={500}
      />
      <MoodOrb
        color={Colors.dark.link}
        size={100}
        initialX={width * 0.8}
        initialY={height * 0.6}
        delay={1000}
      />
      <MoodOrb
        color={Colors.dark.accent}
        size={60}
        initialX={width * 0.15}
        initialY={height * 0.7}
        delay={1500}
      />
      <MoodOrb
        color={MoodColors.focus}
        size={90}
        initialX={width * 0.5}
        initialY={height * 0.85}
        delay={2000}
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
      >
        <View style={styles.titleContainer}>
          <Animated.Text style={[styles.title, titleStyle]}>
            MoodLensX
          </Animated.Text>
          <Animated.Text style={[styles.subtitle, subtitleStyle]}>
            See your day through the lens of emotion
          </Animated.Text>
        </View>

        <View style={styles.buttonContainer}>
          <AnimatedPressable
            onPress={handlePress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[styles.button, buttonAnimatedStyle]}
          >
            <LinearGradient
              colors={[Colors.dark.link, "#5A1FBF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <ThemedText style={styles.buttonText}>
                View Today's Mood Timeline
              </ThemedText>
              <Feather name="arrow-right" size={20} color="#FFFFFF" />
            </LinearGradient>
          </AnimatedPressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
  },
  titleContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 52,
    fontWeight: "900",
    color: Colors.dark.text,
    textAlign: "center",
    textShadowOffset: { width: 0, height: 0 },
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.dark.text,
    opacity: 0.7,
    textAlign: "center",
    marginTop: Spacing.lg,
  },
  buttonContainer: {
    paddingBottom: Spacing["3xl"],
  },
  button: {
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing["2xl"],
    gap: Spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
