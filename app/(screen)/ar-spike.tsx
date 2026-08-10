// Stage 4 spike screen — NOT part of the real navigation flow.
// Validates ViroARImageMarker + Viro3DObject tracking quality against
// the current AR.js/WebView implementation, per REFACTOR_PLAN.md Stage 4
// item 1. Throwaway: delete this file (and its Stack.Screen entry in
// _layout.tsx) once the spike/viro-ar-image-marker branch's decision is made.
import React from "react";
import {
  ViroARScene,
  ViroARSceneNavigator,
  ViroARImageMarker,
  ViroARTrackingTargets,
  Viro3DObject,
  ViroAmbientLight,
} from "@reactvision/react-viro";

// physicalWidth is the REAL WORLD width (in meters) of the marker image as
// printed/displayed. This value must be re-measured for whatever medium the
// marker is shown on during testing (printed paper vs. a second screen) —
// tracking quality degrades badly if this doesn't match reality.
const MARKER_PHYSICAL_WIDTH_METERS = 0.1;

ViroARTrackingTargets.createTargets({
  kupukupu: {
    source: require("../../assets/ar/pattern-kupukupu.png"),
    orientation: "Up",
    physicalWidth: MARKER_PHYSICAL_WIDTH_METERS,
  },
});

const ArSpikeScene = () => {
  return (
    <ViroARScene>
      <ViroAmbientLight color="#ffffff" intensity={300} />
      <ViroARImageMarker target="kupukupu">
        <Viro3DObject
          type="GLB"
          source={require("../../assets/ar/butterfly.glb")}
          position={[0, 0, 0]}
          scale={[0.05, 0.05, 0.05]}
        />
      </ViroARImageMarker>
    </ViroARScene>
  );
};

const ArSpikeScreen = () => {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      initialScene={{ scene: ArSpikeScene }}
      style={{ flex: 1 }}
    />
  );
};

export default ArSpikeScreen;
