import { Image, Pressable, StyleSheet, View } from "react-native";
import { Link } from "expo-router";
import Swiper from "react-native-swiper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BulletCategory from "@/components/BulletCategory";
import CarouselItems from "@/components/CarouselItems";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Categories } from "@/constants/Categories";
import { Colors } from "@/constants/Colors";
import { getGreeting } from "@/constants/Greetings";
import { ImageSlides } from "@/constants/Images";

const INSTAGRAM_URL = "https://www.instagram.com/bontomarannueducationpark/";

const HomeHeader = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
      <ThemedText
        type="subtitle"
        lightColor={Colors.light.onHeader}
        darkColor={Colors.dark.onHeader}
      >
        Halo, {getGreeting().toLowerCase()}!
      </ThemedText>
      <ThemedText
        type="title"
        accessibilityRole="header"
        lightColor={Colors.light.onHeader}
        darkColor={Colors.dark.onHeader}
      >
        Selamat datang di Kebun Binatang Bonto Marannu
      </ThemedText>
    </View>
  );
};

const SectionTitle = ({ children }: { children: string }) => (
  <ThemedText type="subtitle" accessibilityRole="header">
    {children}
  </ThemedText>
);

const Gallery = () => (
  <View style={styles.gallery}>
    <Swiper
      dotColor={Colors.onImage}
      activeDotColor={Colors.primary.background}
    >
      {ImageSlides.map((item) => (
        <Image
          key={item.id}
          accessibilityLabel={`Foto galeri wisata ${item.id}`}
          accessible
          source={item.url}
          resizeMode="cover"
          style={styles.galleryImage}
        />
      ))}
    </Swiper>
  </View>
);

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{
        light: Colors.light.header,
        dark: Colors.dark.header,
      }}
      headerImage={<HomeHeader />}
    >
      <View style={styles.section}>
        <SectionTitle>Kategori Hewan</SectionTitle>
        <View style={styles.categories}>
          {Categories.map((item) => (
            <BulletCategory
              key={item.id}
              title={item.title}
              icon={item.icon}
              href={{
                pathname: "/(screen)/byCategory/[category]",
                params: { id: item.id, category: item.category },
              }}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SectionTitle>Klasifikasi Hewan</SectionTitle>
        <CarouselItems />
      </View>

      <View style={styles.section}>
        <SectionTitle>Galeri Wisata</SectionTitle>
        <Gallery />
        <Link asChild href={INSTAGRAM_URL}>
          <Pressable accessibilityRole="link" style={styles.moreLink}>
            <ThemedText type="link">Lihat lebih lengkap di Instagram</ThemedText>
          </Pressable>
        </Link>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 8,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  section: {
    gap: 8,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gallery: {
    aspectRatio: 16 / 9,
    borderRadius: 20,
    overflow: "hidden",
  },
  galleryImage: {
    width: "100%",
    height: "100%",
  },
  moreLink: {
    minHeight: 48,
    justifyContent: "center",
  },
});
