import type { ConfigContext, ExpoConfig } from "expo/config";

// Plain .js — Expo loads app.config as CJS and cannot resolve sibling .ts imports.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { DEFAULT_SERVER_URL } = require("./constants/default-server-url.js") as {
  DEFAULT_SERVER_URL: string;
};

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "BTW App",
  slug: "btw-mobile",
  version: "3.0.1",
  orientation: "portrait",
  icon: "./assets/images/logo-btw.png",
  scheme: "whmobile",
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#6D94B3",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    package: "com.platenprime.btwmobile",
    versionCode: 301,
  },
  web: {
    output: "single",
    favicon: "./assets/images/logo-btw.png",
  },
  plugins: [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/logo-btw.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#E8EEF8",
        dark: {
          backgroundColor: "#001020",
        },
      },
    ],
    "expo-font",
    "expo-image",
    "expo-secure-store",
    "expo-status-bar",
    "expo-web-browser",
    [
      "expo-camera",
      {
        cameraPermission:
          "Потрібен доступ до камери для сканування штрихкодів товарів на складі.",
        microphonePermission: false,
        recordAudioAndroid: false,
        barcodeScannerEnabled: true,
      },
    ],
    [
      "expo-build-properties",
      {
        android: {
          enableMinifyInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
        },
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    router: {},
    eas: {
      projectId: "51e775a3-3664-4456-ac58-b768b246f618",
    },
    serverUrl: process.env.EXPO_PUBLIC_SERVER_URL?.trim() || DEFAULT_SERVER_URL,
  },
});
