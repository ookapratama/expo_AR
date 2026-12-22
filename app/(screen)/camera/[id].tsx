import React, { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import { ArMessage } from "@/components/ar/ArMessage";
import { ArOverlay } from "@/components/ar/ArOverlay";
import { CameraPermissionGate } from "@/components/ar/CameraPermissionGate";
import { WebArView } from "@/components/ar/WebArView";
import { AR_ENGINE, AR_HOST_URL } from "@/constants/Config";
import { AnimalImages, hasAR } from "@/constants/Images";

import type { ArStatus, ArViewProps } from "@/components/ar/types";

const ArEngineView = (props: ArViewProps) => {
  if (AR_ENGINE === "viro") {
    const { ViroArView } =
      require("@/components/ar/ViroArView") as typeof import("@/components/ar/ViroArView");
    return <ViroArView {...props} />;
  }
  if (!AR_HOST_URL) return null;
  return <WebArView pageUrl={AR_HOST_URL} {...props} />;
};

const ArSession = ({ slug, title }: { slug: string; title: string }) => {
  const [status, setStatus] = useState<ArStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const retry = useCallback(() => {
    setStatus("loading");
    setError(null);
  }, []);

  if (error) {
    return (
      <ArMessage
        title="AR tidak tersedia"
        message={error}
        actionLabel="Coba lagi"
        onAction={retry}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ArEngineView slug={slug} onStatus={setStatus} onError={setError} />
      <ArOverlay slug={slug} title={title} status={status} />
    </View>
  );
};

const CameraScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const animal = AnimalImages.find((item) => item.slug === id && hasAR(item));

  if (!animal) {
    return (
      <ArMessage
        title="Tidak ditemukan"
        message="Model AR untuk hewan ini belum tersedia."
      />
    );
  }

  if (AR_ENGINE === "webview" && !AR_HOST_URL) {
    return (
      <ArMessage
        title="AR belum dikonfigurasi"
        message="Isi EXPO_PUBLIC_AR_HOST_URL dengan alamat https halaman AR di file .env (lihat .env.example), lalu jalankan ulang aplikasi."
      />
    );
  }

  return (
    <CameraPermissionGate>
      <ArSession key={animal.slug} slug={animal.slug} title={animal.title} />
    </CameraPermissionGate>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
});

export default CameraScreen;
