import fs from "fs";
import path from "path";

import { AnimalImages, hasAR } from "@/constants/Images";

const WEB_VIEW_DIR = path.join(__dirname, "..", "webView");
const PUBLIC_DIR = path.join(WEB_VIEW_DIR, "public");
const MAX_MODEL_BYTES = 5 * 1000 * 1000;

interface ArFiles {
  model: string;
  marker: string;
}

const arAnimals = AnimalImages.filter(hasAR);
const arSlugs = arAnimals.map((animal) => animal.slug).sort();
const arCases = arAnimals.map((animal) => [animal.slug, animal.ar as ArFiles] as const);

const loadArAssetSlugs = (): string[] => {
  const modelsDir = path.join(PUBLIC_DIR, "3d");
  for (const animalDir of fs.readdirSync(modelsDir)) {
    for (const file of fs.readdirSync(path.join(modelsDir, animalDir))) {
      jest.doMock(path.join(modelsDir, animalDir, file), () => 1);
    }
  }
  const assets = jest.requireActual<typeof import("@/constants/arAssets")>("@/constants/arAssets");
  return Object.keys(assets.AR_ASSETS).sort();
};

const readPageModels = (): Record<string, ArFiles> => {
  const html = fs.readFileSync(path.join(WEB_VIEW_DIR, "index.html"), "utf8");
  const literal = /const animalModels = (\{[\s\S]*?\n\s*\});/.exec(html)?.[1];
  if (!literal) throw new Error("animalModels not found in webView/index.html");
  const evaluate = new Function("MODEL_PATH", "MARKER_PATH", `return (${literal});`);
  return evaluate("3d/", "marker/");
};

const countGlbMeshes = (file: string): number => {
  const glb = fs.readFileSync(file);
  if (glb.toString("ascii", 0, 4) !== "glTF" || glb.toString("ascii", 16, 20) !== "JSON") {
    return 0;
  }
  const json = glb.toString("utf8", 20, 20 + glb.readUInt32LE(12));
  return (JSON.parse(json) as { meshes?: unknown[] }).meshes?.length ?? 0;
};

describe("AR contract", () => {
  it("should have a unique slug for every animal", () => {
    const slugs = AnimalImages.map((animal) => animal.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(arCases)("should have model and marker files on disk for %s", (_, ar) => {
    expect(fs.existsSync(path.join(PUBLIC_DIR, ar.model))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC_DIR, ar.marker))).toBe(true);
  });

  it.each(arCases)("should ship a small model with a mesh for %s", (_, ar) => {
    const file = path.join(PUBLIC_DIR, ar.model);
    expect(fs.statSync(file).size).toBeLessThanOrEqual(MAX_MODEL_BYTES);
    expect(countGlbMeshes(file)).toBeGreaterThan(0);
  });

  it("should map exactly the AR slugs to the same files in the web page", () => {
    const expected = Object.fromEntries(arCases);
    expect(readPageModels()).toEqual(expected);
  });

  it("should register exactly the AR slugs as native assets", () => {
    expect(loadArAssetSlugs()).toEqual(arSlugs);
  });
});
