import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import {
  Viro3DObject,
  ViroAmbientLight,
  ViroARImageMarker,
  ViroARScene,
  ViroARSceneNavigator,
  ViroARTrackingTargets,
} from "@reactvision/react-viro";

import { AR_ASSETS, type ArLocalAsset } from "@/constants/arAssets";

import type { ArViewProps } from "./types";

const MARKER_PHYSICAL_WIDTH_METERS = 0.1;

interface SceneProps {
  sceneNavigator: { viroAppProps: ArViewProps };
}

const AnimalScene = (props?: SceneProps) => {
  if (!props) return <ViroARScene />;
  const { slug, onStatus, onError } = props.sceneNavigator.viroAppProps;
  const asset = AR_ASSETS[slug] as ArLocalAsset;

  return (
    <ViroARScene>
      <ViroAmbientLight color="#ffffff" intensity={300} />
      <ViroARImageMarker
        target={slug}
        onAnchorFound={() => onStatus("found")}
        onAnchorRemoved={() => onStatus("lost")}
      >
        <Viro3DObject
          type="GLB"
          source={asset.model}
          position={[0, 0, 0]}
          scale={[asset.scale, asset.scale, asset.scale]}
          onError={() => onError("Model 3D tidak bisa dimuat.")}
        />
      </ViroARImageMarker>
    </ViroARScene>
  );
};

export const ViroArView = ({ slug, onStatus, onError }: ArViewProps) => {
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    const asset = AR_ASSETS[slug];
    if (!asset) return onError("Model AR belum tersedia.");
    ViroARTrackingTargets.createTargets({
      [slug]: {
        source: asset.marker,
        orientation: "Up",
        physicalWidth: MARKER_PHYSICAL_WIDTH_METERS,
      },
    });
    setIsRegistered(true);
    onStatus("ready");
  }, [slug, onStatus, onError]);

  if (!isRegistered) return null;

  return (
    <ViroARSceneNavigator
      autofocus
      initialScene={{ scene: AnimalScene }}
      viroAppProps={{ slug, onStatus, onError }}
      style={styles.navigator}
    />
  );
};

const styles = StyleSheet.create({
  navigator: {
    flex: 1,
  },
});
