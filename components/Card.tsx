import { Image, Pressable, StyleSheet, View } from "react-native";
import { Link } from "expo-router";

import { type Animal, hasAR } from "@/constants/Images";

import { ScanBadge } from "./ScanBadge";
import { ThemedText } from "./ThemedText";
import { useColors } from "./useColors";

interface CardProps {
  animal: Animal;
  width: number;
}

const Card = ({ animal, width }: CardProps) => {
  const colors = useColors();
  const canScan = hasAR(animal);

  return (
    <Link
      asChild
      href={{ pathname: "/(screen)/details/[id]", params: { id: animal.id } }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          canScan ? `${animal.title}, bisa di-scan` : animal.title
        }
        android_ripple={{ color: colors.border }}
        style={{
          ...styles.card,
          width,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      >
        <View style={[styles.frame, { backgroundColor: colors.surfaceMuted }]}>
          <Image source={animal.url} resizeMode="cover" style={styles.image} />
        </View>
        <View style={styles.body}>
          <ThemedText type="defaultSemiBold" style={styles.title}>
            {animal.title}
          </ThemedText>
          {canScan && <ScanBadge />}
        </View>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    overflow: "hidden",
  },
  frame: {
    width: "100%",
    aspectRatio: 4 / 3,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  body: {
    gap: 8,
    padding: 12,
  },
  title: {
    textTransform: "capitalize",
  },
});

export default Card;
