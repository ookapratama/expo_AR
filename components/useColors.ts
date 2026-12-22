import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";

export const useColors = () => Colors[useColorScheme() === "dark" ? "dark" : "light"];

export const useHeaderOptions = () => {
  const colors = useColors();

  return {
    headerTitleAlign: "center" as const,
    headerTitleStyle: { fontWeight: "bold" as const, color: colors.onHeader },
    headerStyle: { backgroundColor: colors.header },
    headerTintColor: colors.onHeader,
  };
};
