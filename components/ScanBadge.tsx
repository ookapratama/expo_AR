import { StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { ThemedText } from "./ThemedText";
import { useColors } from "./useColors";

export const ScanBadge = () => {
  const colors = useColors();

  return (
    <View style={[styles.badge, { backgroundColor: colors.badge }]}>
      <MaterialCommunityIcons name="cube-scan" size={16} color={colors.onBadge} />
      <ThemedText style={[styles.label, { color: colors.onBadge }]}>
        Bisa di-scan
      </ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  label: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
  },
});
