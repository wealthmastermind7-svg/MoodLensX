import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "@/screens/HomeScreen";
import TimelineScreen from "@/screens/TimelineScreen";
import EventDetailScreen from "@/screens/EventDetailScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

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

export type AppStackParamList = {
  Home: undefined;
  Timeline: {
    events?: CalendarEvent[];
    isConnected?: boolean;
  } | undefined;
  EventDetail: {
    eventId: string;
    title: string;
    mood: MoodType;
    moodScore: number;
    startTime: string;
    endTime: string;
    description: string;
  };
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Timeline"
        component={TimelineScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Today's Mood" />,
        }}
      />
      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={{
          presentation: "modal",
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}
