import React from "react";
import { StyleSheet } from "react-native";
import { router } from "expo-router";
import { IconButton } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const goBack = () => {
  if (router.canGoBack()) return router.back();
  router.replace("/(screen)/home");
};

export const BackButton = () => {
  const insets = useSafeAreaInsets();

  return (
    <IconButton
      icon="arrow-left"
      iconColor="#fff"
      accessibilityLabel="Kembali"
      onPress={goBack}
      style={[styles.button, { top: insets.top + 8 }]}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    left: 8,
    zIndex: 3,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
});
