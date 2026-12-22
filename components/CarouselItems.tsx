import { Image, Pressable, StyleSheet, View } from "react-native";
import Swiper from "react-native-swiper";
import { Link } from "expo-router";

import { Colors } from "@/constants/Colors";
import { Images } from "@/constants/Images";

import { ThemedText } from "./ThemedText";
import { useColors } from "./useColors";

const CarouselItems = () => {
  const colors = useColors();

  return (
    <View style={styles.container}>
      <Swiper
        dotColor={Colors.onImage}
        activeDotColor={Colors.primary.background}
        paginationStyle={styles.pagination}
      >
        {Images.map((item) => (
          <Link
            key={item.id}
            asChild
            href={{
              pathname: "/(screen)/byClassification/[classification]",
              params: { classification: item.from },
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Hewan yang hidup di ${item.from}`}
              style={{ ...styles.slide, backgroundColor: colors.surfaceMuted }}
            >
              <Image source={item.image} resizeMode="cover" style={styles.image} />
              <View style={styles.scrim}>
                <ThemedText
                  type="defaultSemiBold"
                  lightColor={Colors.onImage}
                  darkColor={Colors.onImage}
                >
                  Hidup di {item.from}
                </ThemedText>
              </View>
            </Pressable>
          </Link>
        ))}
      </Swiper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    aspectRatio: 16 / 9,
    borderRadius: 20,
    overflow: "hidden",
  },
  slide: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  scrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
    backgroundColor: Colors.imageScrim,
  },
  pagination: {
    bottom: 4,
  },
});

export default CarouselItems;
