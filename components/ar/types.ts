export type ArStatus = "loading" | "ready" | "found" | "lost";

export interface ArViewProps {
  slug: string;
  onStatus: (status: ArStatus) => void;
  onError: (message: string) => void;
}
