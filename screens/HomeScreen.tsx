import React, { useEffect, useState } from "react";
import { View, StyleSheet, Pressable, Dimensions, Platform, Alert } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as AuthSession from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";

import { ThemedText } from "@/components/ThemedText";
import { MoodOrb } from "@/components/MoodOrb";
import { Colors, Spacing, BorderRadius, MoodColors } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

WebBrowser.maybeCompleteAuthSession();

const { width, height } = Dimensions.get("window");

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, "Home">;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const GOOGLE_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || "";

const discovery = {
  authorizationEndpoint: "https://accounts.google.com/o/oauth2/v2/auth",
  tokenEndpoint: "https://oauth2.googleapis.com/token",
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const buttonScale = useSharedValue(1);
  const connectButtonScale = useSharedValue(1);
  const titleGlow = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  
  const [isConnected, setIsConnected] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const redirectUri = AuthSession.makeRedirectUri({
    scheme: "moodlensx",
  });

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: GOOGLE_CLIENT_ID,
      scopes: [
        "https://www.googleapis.com/auth/calendar.readonly",
        "https://www.googleapis.com/auth/calendar.events.readonly",
      ],
      redirectUri,
    },
    discovery
  );

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      if (authentication?.accessToken) {
        setAccessToken(authentication.accessToken);
        setIsConnected(true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }
  }, [response]);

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

  const connectButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: connectButtonScale.value }],
  }));

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handleConnectPressIn = () => {
    connectButtonScale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handleConnectPressOut = () => {
    connectButtonScale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handleViewTimeline = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (isConnected && accessToken) {
      try {
        const events = await fetchCalendarEvents(accessToken);
        navigation.navigate("Timeline", { events, isConnected: true });
      } catch (error) {
        Alert.alert("Error", "Unable to fetch calendar events. Showing demo events instead.");
        navigation.navigate("Timeline", { isConnected: false });
      }
    } else {
      navigation.navigate("Timeline", { isConnected: false });
    }
  };

  const handleConnectCalendar = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (!GOOGLE_CLIENT_ID) {
      Alert.alert(
        "Setup Required",
        "To connect your Google Calendar, a Google OAuth Client ID is needed. For now, enjoy the demo with sample events!"
      );
      return;
    }

    try {
      await promptAsync();
    } catch (error) {
      Alert.alert("Connection Error", "Unable to connect to Google Calendar. Please try again.");
    }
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

          {isConnected && (
            <View style={styles.connectedBadge}>
              <Feather name="check-circle" size={14} color={MoodColors.focus} />
              <ThemedText style={styles.connectedText}>
                Calendar Connected
              </ThemedText>
            </View>
          )}
        </View>

        <View style={styles.buttonContainer}>
          {!isConnected && GOOGLE_CLIENT_ID && (
            <AnimatedPressable
              onPress={handleConnectCalendar}
              onPressIn={handleConnectPressIn}
              onPressOut={handleConnectPressOut}
              style={[styles.connectButton, connectButtonAnimatedStyle]}
              disabled={!request}
            >
              <Feather name="calendar" size={18} color={Colors.dark.accent} />
              <ThemedText style={styles.connectButtonText}>
                Connect Google Calendar
              </ThemedText>
            </AnimatedPressable>
          )}

          <AnimatedPressable
            onPress={handleViewTimeline}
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
                {isConnected ? "View Your Mood Timeline" : "View Demo Timeline"}
              </ThemedText>
              <Feather name="arrow-right" size={20} color="#FFFFFF" />
            </LinearGradient>
          </AnimatedPressable>
        </View>
      </View>
    </View>
  );
}

async function fetchCalendarEvents(accessToken: string) {
  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?` +
      `timeMin=${startOfDay.toISOString()}&` +
      `timeMax=${endOfDay.toISOString()}&` +
      `singleEvents=true&` +
      `orderBy=startTime`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Calendar connection expired. Please reconnect.");
    }
    throw new Error("Failed to fetch calendar events");
  }

  const data = await response.json();
  const events = data.items || [];

  type MoodType = "joy" | "calm" | "focus" | "stress" | "unknown";

  return events.map((event: any) => {
    const startDate = new Date(event.start?.dateTime || event.start?.date);
    const endDate = new Date(event.end?.dateTime || event.end?.date);
    
    const text = `${event.summary || ""} ${event.description || ""}`;
    const { mood, score } = analyzeSentiment(text);

    return {
      id: event.id,
      title: event.summary || "Untitled Event",
      startTime: formatTime(startDate),
      endTime: formatTime(endDate),
      description: event.description || "No description",
      mood,
      moodScore: score,
    };
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function analyzeSentiment(text: string): { mood: "joy" | "calm" | "focus" | "stress" | "unknown"; score: number } {
  const lowerText = text.toLowerCase();

  const moodKeywords = {
    joy: [
      "party", "celebration", "birthday", "happy", "fun", "lunch", "dinner",
      "friends", "family", "vacation", "trip", "holiday", "game", "play",
      "concert", "movie", "date", "wedding", "hangout", "drinks", "brunch",
    ],
    calm: [
      "meditation", "yoga", "spa", "massage", "relax", "rest", "sleep",
      "peaceful", "quiet", "nature", "walk", "break", "breathing", "mindful",
    ],
    focus: [
      "work", "meeting", "project", "deadline", "task", "focus", "study",
      "learn", "review", "planning", "strategy", "deep work", "coding",
      "design", "presentation", "workshop", "training",
    ],
    stress: [
      "urgent", "emergency", "deadline", "asap", "critical",
      "performance", "evaluation", "exam", "test", "interview", "doctor",
      "dentist", "hospital", "issue", "problem", "crisis",
    ],
  };

  let detectedMood: "joy" | "calm" | "focus" | "stress" | "unknown" = "unknown";
  let maxMatches = 0;

  for (const [mood, keywords] of Object.entries(moodKeywords)) {
    const matches = keywords.filter((keyword) =>
      lowerText.includes(keyword)
    ).length;
    
    if (matches > maxMatches) {
      maxMatches = matches;
      detectedMood = mood as "joy" | "calm" | "focus" | "stress";
    }
  }

  const baseScore = 0.5 + Math.random() * 0.3;
  const bonusScore = Math.min(maxMatches * 0.1, 0.2);
  const score = Math.min(baseScore + bonusScore, 1);

  return { mood: detectedMood, score };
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
  connectedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.xl,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  connectedText: {
    fontSize: 14,
    color: MoodColors.focus,
    fontWeight: "500",
  },
  buttonContainer: {
    paddingBottom: Spacing["3xl"],
    gap: Spacing.md,
  },
  connectButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing["2xl"],
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.dark.accent,
    backgroundColor: "rgba(0, 255, 224, 0.1)",
  },
  connectButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.dark.accent,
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
