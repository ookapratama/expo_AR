import type { ImageSourcePropType } from "react-native";

export interface ArLocalAsset {
  marker: ImageSourcePropType;
  model: ImageSourcePropType;
  scale: number;
}

const DEFAULT_SCALE = 0.05;

export const AR_ASSETS: Partial<Record<string, ArLocalAsset>> = {
  monyet: {
    marker: require("../webView/public/marker/image/pattern-monyet.png"),
    model: require("../webView/public/3d/monyet/monyet2.glb"),
    scale: DEFAULT_SCALE,
  },
  "ikan-badut": {
    marker: require("../webView/public/marker/image/pattern-badut.png"),
    model: require("../webView/public/3d/ikan/ikan.glb"),
    scale: DEFAULT_SCALE,
  },
  "elang-emas": {
    marker: require("../webView/public/marker/image/pattern-elangEmas.png"),
    model: require("../webView/public/3d/elang/elang.glb"),
    scale: DEFAULT_SCALE,
  },
  "penguin-afrika": {
    marker: require("../webView/public/marker/image/pattern-penguin.png"),
    model: require("../webView/public/3d/penguin/penguin.glb"),
    scale: DEFAULT_SCALE,
  },
  "kupu-kupu": {
    marker: require("../webView/public/marker/image/pattern-kupukupu.png"),
    model: require("../webView/public/3d/kupukupu/butterfly.glb"),
    scale: DEFAULT_SCALE,
  },
  "burung-norfolk": {
    marker: require("../webView/public/marker/image/pattern-burungNorfolk.png"),
    model: require("../webView/public/3d/norfolk/norfolk.glb"),
    scale: DEFAULT_SCALE,
  },
  "kura-kura": {
    marker: require("../webView/public/marker/image/pattern-kurakura.png"),
    model: require("../webView/public/3d/kurakura/kura2.glb"),
    scale: DEFAULT_SCALE,
  },
  bunglon: {
    marker: require("../webView/public/marker/image/pattern-bunglon.png"),
    model: require("../webView/public/3d/bunglon/bunglon.glb"),
    scale: DEFAULT_SCALE,
  },
  "kuaus-raja": {
    marker: require("../webView/public/marker/image/pattern-kuausRaja.png"),
    model: require("../webView/public/3d/kuaus/kuaus.glb"),
    scale: DEFAULT_SCALE,
  },
};
