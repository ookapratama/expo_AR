import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { WebView, type WebViewMessageEvent } from "react-native-webview";

import type { ArStatus, ArViewProps } from "./types";

const READY_TIMEOUT_MS = 30000;
const LOAD_ERROR =
  "Halaman AR tidak bisa dimuat. Periksa koneksi internet lalu coba lagi.";

const PAGE_STATUS: Partial<Record<string, ArStatus>> = {
  ready: "ready",
  markerFound: "found",
  markerLost: "lost",
};

const getOrigin = (url: string): string =>
  /^https:\/\/[^/?#]+/i.exec(url)?.[0].toLowerCase() ?? "";

const getMessageType = (data: string): string => {
  try {
    const message: { type?: unknown } | null = JSON.parse(data);
    return typeof message?.type === "string" ? message.type : "";
  } catch {
    return "";
  }
};

interface WebArViewProps extends ArViewProps {
  pageUrl: string;
}

export const WebArView = ({
  pageUrl,
  slug,
  onStatus,
  onError,
}: WebArViewProps) => {
  const [isReady, setIsReady] = useState(false);
  const origin = getOrigin(pageUrl);

  useEffect(() => {
    if (isReady) return;
    const timeout = setTimeout(() => onError(LOAD_ERROR), READY_TIMEOUT_MS);
    return () => clearTimeout(timeout);
  }, [isReady, onError]);

  const handleMessage = ({ nativeEvent }: WebViewMessageEvent) => {
    const type = getMessageType(nativeEvent.data);
    if (type === "error") {
      return onError(
        "AR gagal dijalankan. Pastikan kamera tidak dipakai aplikasi lain."
      );
    }
    const status = PAGE_STATUS[type];
    if (!status) return;
    setIsReady(true);
    onStatus(status);
  };

  return (
    <WebView
      source={{ uri: `${pageUrl}?animal=${encodeURIComponent(slug)}` }}
      style={styles.webview}
      originWhitelist={[origin]}
      onShouldStartLoadWithRequest={({ url }) =>
        url === "about:blank" || getOrigin(url) === origin
      }
      onMessage={handleMessage}
      onError={() => onError(LOAD_ERROR)}
      onHttpError={() => onError(LOAD_ERROR)}
      onRenderProcessGone={() => onError(LOAD_ERROR)}
      onContentProcessDidTerminate={() => onError(LOAD_ERROR)}
      javaScriptEnabled
      domStorageEnabled
      allowsInlineMediaPlayback
      mediaPlaybackRequiresUserAction={false}
      mediaCapturePermissionGrantType="grantIfSameHostElseDeny"
      androidLayerType="hardware"
    />
  );
};

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    backgroundColor: "#000",
  },
});
