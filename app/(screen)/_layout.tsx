import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import React from "react";

import { useColorScheme } from "@/hooks/useColorScheme";
import { Colors } from "@/constants/Colors";

const ScreenLayout = () => {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack
        initialRouteName="home"
        screenOptions={{
          headerTitleStyle: { fontWeight: "bold" },
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: Colors.primary.background },
          headerTintColor: "#fff",
        }}
      >
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="byCategory/[category]" />
        <Stack.Screen name="byClassification/[classification]"  />
        <Stack.Screen
          name="details/[id]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="camera/[id]"
          options={{
            headerShown: false,
          }}
        />
        {/* Stage 4 spike (spike/viro-ar-image-marker branch) — throwaway,
            remove this entry alongside ar-spike.tsx once the spike concludes. */}
        <Stack.Screen
          name="ar-spike"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
};

export default ScreenLayout;
