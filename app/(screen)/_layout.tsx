import { Stack } from "expo-router";
import React from "react";

import { useHeaderOptions } from "@/components/useColors";

const ScreenLayout = () => {
  const headerOptions = useHeaderOptions();

  return (
    <Stack initialRouteName="home" screenOptions={headerOptions}>
      <Stack.Screen name="home" options={{ headerShown: false }} />
      <Stack.Screen name="byCategory/[category]" />
      <Stack.Screen name="byClassification/[classification]" />
      <Stack.Screen name="details/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="camera/[id]" options={{ headerShown: false }} />
    </Stack>
  );
};

export default ScreenLayout;
