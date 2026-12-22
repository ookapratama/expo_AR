import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";

import { Colors } from "@/constants/Colors";

import { BackButton } from "./BackButton";

interface ArMessageProps {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const ArMessage = ({
  title,
  message,
  actionLabel,
  onAction,
}: ArMessageProps) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.message}>{message}</Text>
    {actionLabel && onAction && (
      <Button
        mode="contained"
        buttonColor={Colors.primary.background}
        textColor={Colors.primary.text}
        contentStyle={styles.buttonContent}
        onPress={onAction}
      >
        {actionLabel}
      </Button>
    )}
    <BackButton />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
    backgroundColor: "#000",
  },
  buttonContent: {
    minHeight: 48,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  message: {
    color: "#fff",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
});
