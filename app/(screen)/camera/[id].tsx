// ARWebView.tsx
import React from "react";
import { WebView } from "react-native-webview";
import { StyleSheet, View, Platform } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { AR_HOST_URL } from "@/constants/Config";

const ARWebView = () => {
  const { idx } = useLocalSearchParams<{ idx: string }>();
  const injectedJavaScript = `
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(function(stream) {
          console.log('Camera access granted');
        })
        .catch(function(err) {
          console.log('Camera access error:', err);
        });
    }
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: `${AR_HOST_URL}?animal=${idx}` }}
        style={styles.webview}
        javaScriptEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        mixedContentMode="always"
        androidHardwareAccelerationDisabled={false}
        domStorageEnabled={true}
        cacheEnabled={true}
        geolocationEnabled={true}
        useWebKit={true}
        originWhitelist={["*"]}
        onShouldStartLoadWithRequest={() => true}
        startInLoadingState={true}
        injectedJavaScript={injectedJavaScript}
        {...(Platform.OS === "ios"
          ? {
              mediaPlaybackRequiresUserAction: false,
              allowsInlineMediaPlayback: true,
            }
          : {
              androidLayerType: "hardware",
            })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  webview: {
    flex: 1,
  },
});

export default ARWebView;
