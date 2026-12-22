import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from "react-native-paper";
import "react-native-reanimated";

import { useColors, useHeaderOptions } from "@/components/useColors";
import { useColorScheme } from "@/hooks/useColorScheme";

SplashScreen.preventAutoHideAsync();

const useAppThemes = () => {
  const isDark = useColorScheme() === "dark";
  const colors = useColors();
  const paperBase = isDark ? MD3DarkTheme : MD3LightTheme;
  const navigationBase = isDark ? DarkTheme : DefaultTheme;

  return {
    paper: {
      ...paperBase,
      colors: {
        ...paperBase.colors,
        primary: colors.heading,
        onPrimary: colors.surface,
        background: colors.background,
        onBackground: colors.text,
        surface: colors.surface,
        onSurface: colors.text,
        onSurfaceVariant: colors.textMuted,
        outline: colors.border,
      },
    },
    navigation: {
      ...navigationBase,
      colors: {
        ...navigationBase.colors,
        primary: colors.heading,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
      },
    },
  };
};

export default function RootLayout() {
  const themes = useAppThemes();
  const headerOptions = useHeaderOptions();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return;
  }

  return (
    <PaperProvider theme={themes.paper}>
      <ThemeProvider value={themes.navigation}>
        <Stack screenOptions={headerOptions}>
          <Stack.Screen name="(screen)" options={{ headerShown: false }} />
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="light" />
      </ThemeProvider>
    </PaperProvider>
  );
}
