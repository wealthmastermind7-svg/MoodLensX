import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { MoodBlock } from "@/components/MoodBlock";
import { MoodOrb } from "@/components/MoodOrb";
import { Colors, Spacing, MoodColors, BorderRadius } from "@/constants/theme";
import { AppStackParamList } from "@/navigation/AppStackNavigator";

const { width, height } = Dimensions.get("window");

type TimelineScreenProps = {
  navigation: NativeStackNavigationProp<AppStackParamList, "Timeline">;
  route: {
    params?: {
      events?: CalendarEvent[];
      isConnected?: boolean;
    };
  };
};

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

const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: "1",
    title: "Morning Meditation",
    startTime: "7:00 AM",
    endTime: "7:30 AM",
    description: "Start the day with 30 minutes of mindfulness and breathing exercises.",
    mood: "calm",
    moodScore: 0.85,
  },
  {
    id: "2",
    title: "Team Standup",
    startTime: "9:00 AM",
    endTime: "9:30 AM",
    description: "Daily sync with the engineering team to discuss progress and blockers.",
    mood: "focus",
    moodScore: 0.7,
  },
  {
    id: "3",
    title: "Client Presentation",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    description: "Present Q4 roadmap to key stakeholders. High visibility meeting.",
    mood: "stress",
    moodScore: 0.9,
  },
  {
    id: "4",
    title: "Lunch with Friends",
    startTime: "12:30 PM",
    endTime: "1:30 PM",
    description: "Catching up with college friends at the new Italian place downtown.",
    mood: "joy",
    moodScore: 0.95,
  },
  {
    id: "5",
    title: "Deep Work Session",
    startTime: "2:00 PM",
    endTime: "4:00 PM",
    description: "Focused coding time. No meetings, no distractions.",
    mood: "focus",
    moodScore: 0.8,
  },
  {
    id: "6",
    title: "Product Review",
    startTime: "4:30 PM",
    endTime: "5:30 PM",
    description: "Review new feature designs with the product team.",
    mood: "unknown",
    moodScore: 0.5,
  },
  {
    id: "7",
    title: "Evening Yoga",
    startTime: "6:00 PM",
    endTime: "7:00 PM",
    description: "Wind down with a relaxing yoga session at the studio.",
    mood: "calm",
    moodScore: 0.9,
  },
];

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export default function TimelineScreen({ navigation, route }: TimelineScreenProps) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const scrollX = useSharedValue(0);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const events = route.params?.events || MOCK_EVENTS;
  const isConnected = route.params?.isConnected || false;

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const filteredEvents = selectedMood
    ? events.filter((e) => e.mood === selectedMood)
    : events;

  const handleEventPress = useCallback(
    (event: CalendarEvent) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      navigation.navigate("EventDetail", {
        eventId: event.id,
        title: event.title,
        mood: event.mood,
        moodScore: event.moodScore,
        startTime: event.startTime,
        endTime: event.endTime,
        description: event.description,
      });
    },
    [navigation]
  );

  const handleFilterPress = (mood: MoodType | null) => {
    Haptics.selectionAsync();
    setSelectedMood(mood === selectedMood ? null : mood);
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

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
        color={MoodColors.calm}
        size={80}
        initialX={width * 0.85}
        initialY={height * 0.3}
        delay={0}
      />
      <MoodOrb
        color={Colors.dark.link}
        size={60}
        initialX={width * 0.1}
        initialY={height * 0.5}
        delay={1000}
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.lg,
          },
        ]}
      >
        <View style={styles.dateContainer}>
          <ThemedText style={styles.dateText}>{today}</ThemedText>
          <View style={styles.eventCount}>
            <Feather name="calendar" size={14} color={Colors.dark.accent} />
            <ThemedText style={styles.eventCountText}>
              {filteredEvents.length} events
            </ThemedText>
            {!isConnected && (
              <View style={styles.demoTag}>
                <ThemedText style={styles.demoTagText}>Demo</ThemedText>
              </View>
            )}
          </View>
        </View>

        <View style={styles.filterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContent}
          >
            <FilterChip
              label="All"
              isSelected={selectedMood === null}
              onPress={() => handleFilterPress(null)}
              color={Colors.dark.link}
            />
            {(Object.keys(MoodColors) as MoodType[]).map((mood) => (
              <FilterChip
                key={mood}
                label={mood.charAt(0).toUpperCase() + mood.slice(1)}
                isSelected={selectedMood === mood}
                onPress={() => handleFilterPress(mood)}
                color={MoodColors[mood]}
              />
            ))}
          </ScrollView>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.dark.link} />
            <ThemedText style={styles.loadingText}>
              Analyzing your events...
            </ThemedText>
          </View>
        ) : filteredEvents.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="calendar" size={48} color={Colors.dark.link} />
            <ThemedText style={styles.emptyText}>
              No events for this filter
            </ThemedText>
          </View>
        ) : (
          <AnimatedScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.timelineContent,
              { paddingBottom: insets.bottom + Spacing.xl },
            ]}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            decelerationRate="fast"
            snapToInterval={width * 0.75 + Spacing.lg}
          >
            {filteredEvents.map((event, index) => (
              <MoodBlock
                key={event.id}
                event={event}
                index={index}
                scrollX={scrollX}
                onPress={() => handleEventPress(event)}
              />
            ))}
          </AnimatedScrollView>
        )}
      </View>
    </View>
  );
}

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  color: string;
}

function FilterChip({ label, isSelected, onPress, color }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.filterChip,
        {
          backgroundColor: isSelected ? color : "rgba(255,255,255,0.1)",
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <ThemedText
        style={[
          styles.filterChipText,
          { color: isSelected ? "#FFFFFF" : Colors.dark.text },
        ]}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  content: {
    flex: 1,
  },
  dateContainer: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  dateText: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.dark.text,
  },
  eventCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  eventCountText: {
    fontSize: 14,
    color: Colors.dark.accent,
    opacity: 0.8,
  },
  demoTag: {
    backgroundColor: "rgba(125, 46, 255, 0.2)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
    marginLeft: Spacing.sm,
  },
  demoTagText: {
    fontSize: 10,
    fontWeight: "600",
    color: Colors.dark.link,
  },
  filterContainer: {
    marginBottom: Spacing.xl,
  },
  filterContent: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: "500",
  },
  timelineContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    gap: Spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.lg,
  },
  loadingText: {
    fontSize: 14,
    color: Colors.dark.text,
    opacity: 0.7,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.lg,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.dark.text,
    opacity: 0.7,
  },
});
