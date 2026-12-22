import React, { useMemo, useRef } from "react";
import { Animated, Image, StyleSheet, View } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";
import { Button } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BackButton } from "@/components/ar/BackButton";
import { ScanBadge } from "@/components/ScanBadge";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useColors } from "@/components/useColors";
import { Colors } from "@/constants/Colors";
import { type Animal, AnimalImages, hasAR } from "@/constants/Images";

const HEADER_MAX_HEIGHT = 300;
const HEADER_MIN_HEIGHT = 100;
const SCROLL_RANGE = [0, HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT];

const useCollapsingHeader = () => {
  const scrollY = useRef(new Animated.Value(0)).current;
  const collapse = (outputRange: number[]) =>
    scrollY.interpolate({
      inputRange: SCROLL_RANGE,
      outputRange,
      extrapolate: "clamp",
    });

  return {
    onScroll: Animated.event(
      [{ nativeEvent: { contentOffset: { y: scrollY } } }],
      { useNativeDriver: false }
    ),
    headerStyle: {
      height: collapse([HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT]),
      opacity: collapse([1, 0.2]),
      transform: [{ translateY: collapse([0, -50]) }],
    },
  };
};

const Fact = ({ label, value }: { label: string; value: string }) => {
  const colors = useColors();

  return (
    <View
      accessible
      style={[
        styles.fact,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <ThemedText style={[styles.factLabel, { color: colors.textMuted }]}>
        {label}
      </ThemedText>
      <ThemedText type="defaultSemiBold">{value}</ThemedText>
    </View>
  );
};

const AnimalInfo = ({ animal }: { animal: Animal }) => {
  const colors = useColors();

  return (
    <>
      <ThemedText
        type="title"
        accessibilityRole="header"
        style={[styles.title, { color: colors.heading }]}
      >
        {animal.title}
      </ThemedText>
      {hasAR(animal) && <ScanBadge />}
      <View style={styles.facts}>
        <Fact label="Kategori" value={animal.category} />
        <Fact label="Klasifikasi" value={`Hidup di ${animal.classification}`} />
      </View>
      <ThemedText
        type="subtitle"
        accessibilityRole="header"
        style={{ color: colors.heading }}
      >
        Deskripsi
      </ThemedText>
      <ThemedText style={styles.description}>
        {animal.desc.replace(/\n\s*/g, "\n\n")}
      </ThemedText>
    </>
  );
};

const ScanAction = ({ slug }: { slug: string }) => {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: insets.bottom + 12, borderColor: colors.border },
      ]}
    >
      <Link
        asChild
        href={{ pathname: "/(screen)/camera/[id]", params: { id: slug } }}
      >
        <Button
          mode="contained"
          icon="camera"
          buttonColor={Colors.primary.background}
          textColor={Colors.primary.text}
          contentStyle={styles.scanContent}
          labelStyle={styles.scanLabel}
        >
          Scan dengan Kamera
        </Button>
      </Link>
    </View>
  );
};

const NotFound = () => (
  <ThemedView style={styles.notFound}>
    <ThemedText type="subtitle" style={styles.centered}>
      Hewan tidak ditemukan
    </ThemedText>
    <ThemedText style={styles.centered}>
      Silakan kembali dan pilih hewan lain.
    </ThemedText>
    <BackButton />
  </ThemedView>
);

const AnimalDetail = ({ animal }: { animal: Animal }) => {
  const insets = useSafeAreaInsets();
  const { onScroll, headerStyle } = useCollapsingHeader();

  return (
    <ThemedView style={styles.container}>
      <Animated.View style={[styles.header, headerStyle]}>
        <Image
          accessible
          accessibilityLabel={`Foto ${animal.title}`}
          source={animal.url}
          style={styles.headerImage}
          resizeMode="cover"
        />
      </Animated.View>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <ThemedView style={styles.content}>
          <AnimalInfo animal={animal} />
        </ThemedView>
      </Animated.ScrollView>
      <View
        pointerEvents="none"
        style={[styles.statusScrim, { height: insets.top }]}
      />
      <BackButton />
      {hasAR(animal) && <ScanAction slug={animal.slug} />}
    </ThemedView>
  );
};

const Detail = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const animal = useMemo(
    () => AnimalImages.find((item) => String(item.id) === id),
    [id]
  );

  return animal ? <AnimalDetail animal={animal} /> : <NotFound />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  headerImage: {
    width: "100%",
    height: "100%",
  },
  scrollView: {
    flex: 1,
    zIndex: 2,
  },
  scrollContent: {
    paddingTop: HEADER_MAX_HEIGHT,
  },
  content: {
    gap: 16,
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20,
  },
  title: {
    textTransform: "capitalize",
  },
  facts: {
    flexDirection: "row",
    gap: 12,
  },
  fact: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  factLabel: {
    fontSize: 14,
    lineHeight: 20,
  },
  description: {
    lineHeight: 28,
  },
  statusScrim: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 3,
    backgroundColor: Colors.imageScrim,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  scanContent: {
    minHeight: 56,
  },
  scanLabel: {
    fontSize: 18,
    lineHeight: 24,
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  centered: {
    textAlign: "center",
  },
});

export default Detail;
