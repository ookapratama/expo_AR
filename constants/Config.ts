export type ArEngine = "webview" | "viro";

const toPageUrl = (value: string | undefined): string | null => {
  const url = value?.trim();
  if (!url || !/^https:\/\/[^/?#]+[^?#]*$/i.test(url)) return null;
  return url.endsWith("/") || url.endsWith(".html") ? url : `${url}/`;
};

export const AR_HOST_URL = toPageUrl(process.env.EXPO_PUBLIC_AR_HOST_URL);

export const AR_ENGINE: ArEngine =
  process.env.EXPO_PUBLIC_AR_ENGINE === "viro" ? "viro" : "webview";
