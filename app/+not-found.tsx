import { Link, Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { Button } from "react-native-paper";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Tidak ditemukan" }} />
      <ThemedView style={styles.container}>
        <ThemedText type="subtitle" style={styles.message}>
          Halaman tidak ditemukan
        </ThemedText>
        <Link asChild href="/">
          <Button mode="contained" contentStyle={styles.buttonContent}>
            Kembali ke beranda
          </Button>
        </Link>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  message: {
    textAlign: "center",
  },
  buttonContent: {
    minHeight: 48,
  },
});
