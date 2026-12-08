import {
  MD3DarkTheme,
  MD3LightTheme,
  PaperProvider,
  useTheme,
} from "react-native-paper";
import { useEffect } from "react";
import Home from "./src/Home";
import { AppProvider } from "./src/context/AppContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useColorScheme } from "react-native";
import * as ScreenCapture from "expo-screen-capture";

export default function App() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const allowScreenCapture = async () => {
      if (await ScreenCapture.isAvailableAsync()) {
        await ScreenCapture.allowScreenCaptureAsync();
      }
    };

    allowScreenCapture();
  }, []);

  const lightTheme = {
    ...MD3LightTheme,

    colors: {
      ...MD3LightTheme.colors,
      primary: "#175DDC",
      onPrimary: "#FFFFFF",
      primaryContainer: "#D8E2EB",
      onPrimaryContainer: "#0C3276",

      secondary: "#0C3276",
      onSecondary: "#FFFFFF",
      secondaryContainer: "#D8E2EB",
      onSecondaryContainer: "#0C3276",

      tertiary: "#2CDDE9",
      onTertiary: "#0C3276",
      tertiaryContainer: "#A2F4FD",
      onTertiaryContainer: "#0C3276",

      error: "#FF6550",
      onError: "#FFFFFF",
      errorContainer: "#FFE0DB",
      onErrorContainer: "#7A1A0A",

      background: "#F3F6F9",
      onBackground: "#282A31",
      surface: "#FFFFFF",
      onSurface: "#282A31",

      surfaceVariant: "#E6EBEF",
      onSurfaceVariant: "#6E7881",
      outline: "#99A7B5",
      outlineVariant: "#D8E2EB",

      shadow: "#000000",
      scrim: "#000000",
      inverseSurface: "#282A31",
      inverseOnSurface: "#F3F6F9",
      inversePrimary: "#A6C8FF",

      elevation: {
        level0: "transparent",
        level1: "#EEF3FA",
        level2: "#E6EEFA",
        level3: "#DEE9F9",
        level4: "#DCE7F8",
        level5: "#D6E3F7",
      },

      surfaceDisabled: "rgba(40, 42, 49, 0.12)",
      onSurfaceDisabled: "rgba(40, 42, 49, 0.38)",
      backdrop: "rgba(0, 0, 0, 0.5)",
    },
  };

  const darkTheme = {
    ...MD3DarkTheme,
    colors: {
      ...MD3DarkTheme.colors,
      primary: "#A6C8FF",
      onPrimary: "#0C3276",
      primaryContainer: "#175DDC",
      onPrimaryContainer: "#FFFFFF",

      secondary: "#A2F4FD",
      onSecondary: "#0C3276",
      secondaryContainer: "#0C3276",
      onSecondaryContainer: "#A2F4FD",

      tertiary: "#2CDDE9",
      onTertiary: "#003A3F",
      tertiaryContainer: "#004F57",
      onTertiaryContainer: "#A2F4FD",

      error: "#FF6550",
      onError: "#3F0A00",
      errorContainer: "#7A1A0A",
      onErrorContainer: "#FFE0DB",

      background: "#1C1E24",
      onBackground: "#E6EBEF",
      surface: "#282A31",
      onSurface: "#E6EBEF",

      surfaceVariant: "#3A3D45",
      onSurfaceVariant: "#CFD4DA",
      outline: "#939DA7",
      outlineVariant: "#6E7881",

      shadow: "#000000",
      scrim: "#000000",
      inverseSurface: "#E6EBEF",
      inverseOnSurface: "#282A31",
      inversePrimary: "#175DDC",

      elevation: {
        level0: "transparent",
        level1: "#22252D",
        level2: "#262A33",
        level3: "#2A2F39",
        level4: "#2C313B",
        level5: "#2F343F",
      },

      surfaceDisabled: "rgba(230, 235, 239, 0.12)",
      onSurfaceDisabled: "rgba(230, 235, 239, 0.38)",
      backdrop: "rgba(0, 0, 0, 0.5)",
    },
  };

  const theme = colorScheme === "dark" ? darkTheme : lightTheme;

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <AppProvider>
          <Home />
        </AppProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
