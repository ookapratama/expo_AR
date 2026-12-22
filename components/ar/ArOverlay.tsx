import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AR_ASSETS } from "@/constants/arAssets";
import { Colors } from "@/constants/Colors";

import { BackButton } from "./BackButton";
import type { ArStatus } from "./types";

const STATUS_TEXT: Record<ArStatus, string> = {
  loading: "Memuat AR...",
  ready: "Mencari marker...",
  found: "Marker ditemukan",
  lost: "Marker hilang, arahkan kamera lagi",
};

interface ArOverlayProps {
  slug: string;
  title: string;
  status: ArStatus;
}

export const ArOverlay = ({ slug, title, status }: ArOverlayProps) => {
  const insets = useSafeAreaInsets();
  const marker = AR_ASSETS[slug]?.marker;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <BackButton />
      <View style={[styles.card, { bottom: insets.bottom + 16 }]}>
        {marker && <Image source={marker} style={styles.marker} />}
        <View style={styles.texts}>
          <Text style={styles.instruction}>
            Arahkan kamera ke marker {title} sampai seluruh bingkai hitam
            terlihat.
          </Text>
          <Text style={styles.status}>{STATUS_TEXT[status]}</Text>
        </View>
        {status === "loading" && (
          <ActivityIndicator color={Colors.primary.background} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  marker: {
    width: 64,
    height: 64,
  },
  texts: {
    flex: 1,
  },
  instruction: {
    color: "#fff",
    fontSize: 14,
  },
  status: {
    color: Colors.primary.background,
    fontWeight: "700",
    marginTop: 4,
  },
});
