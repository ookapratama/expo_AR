import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from "react-native";
import { Link, type Href } from "expo-router";

import { Colors } from "@/constants/Colors";

import { ThemedText } from "./ThemedText";

interface BulletCategoryProps {
  title: string;
  icon: ImageSourcePropType;
  href: Href;
}

const BulletCategory = ({ title, icon, href }: BulletCategoryProps) => (
  <Link asChild href={href}>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Kategori ${title}`}
      style={styles.tile}
    >
      <View style={styles.circle}>
        <Image source={icon} resizeMode="contain" style={styles.icon} />
      </View>
      <ThemedText style={styles.title}>{title}</ThemedText>
    </Pressable>
  </Link>
);

const styles = StyleSheet.create({
  tile: {
    width: "33.33%",
    alignItems: "center",
    gap: 4,
    paddingVertical: 8,
  },
  circle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    padding: 12,
    backgroundColor: Colors.iconCircle,
  },
  icon: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    textTransform: "capitalize",
  },
});

export default BulletCategory;
