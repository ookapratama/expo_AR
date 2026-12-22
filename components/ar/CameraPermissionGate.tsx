import React, { useEffect } from "react";
import { AppState, Linking, StyleSheet, View } from "react-native";
import { useCameraPermissions } from "expo-camera";
import { ActivityIndicator } from "react-native-paper";

import { Colors } from "@/constants/Colors";

import { ArMessage } from "./ArMessage";

export const CameraPermissionGate = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [permission, requestPermission, getPermission] = useCameraPermissions();
  const shouldAsk = permission?.status === "undetermined";

  useEffect(() => {
    if (shouldAsk) requestPermission();
  }, [shouldAsk, requestPermission]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") getPermission();
    });
    return () => subscription.remove();
  }, [getPermission]);

  if (permission?.granted) return <>{children}</>;

  if (!permission || shouldAsk) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={Colors.primary.background} />
      </View>
    );
  }

  return (
    <ArMessage
      title="Izin kamera ditolak"
      message="Kamera dibutuhkan untuk menampilkan hewan dalam AR."
      actionLabel={permission.canAskAgain ? "Izinkan Kamera" : "Buka Pengaturan"}
      onAction={
        permission.canAskAgain ? requestPermission : () => Linking.openSettings()
      }
    />
  );
};

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#000",
  },
});
