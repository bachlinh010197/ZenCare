import type { MD3Theme } from "react-native-paper";
import {
    MD3DarkTheme,
    MD3LightTheme
} from "react-native-paper";

/**
 * React Native Paper - Light theme
 * Customize colors to match your brand
 */
export const paperLightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#0090F5",
    primaryContainer: "#CCE9FD",
    secondary: "#2AAE67",
    secondaryContainer: "#D1F0DF",
    background: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceVariant: "#F0F0F0",
    error: "#DC3545",
  },
};

/**
 * React Native Paper - Dark theme
 */
export const paperDarkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#66BCF9",
    primaryContainer: "#003A62",
    secondary: "#75D29F",
    secondaryContainer: "#114629",
    background: "#151718",
    surface: "#1E2022",
    surfaceVariant: "#2A2D2E",
    error: "#FF6B6B",
  },
};
