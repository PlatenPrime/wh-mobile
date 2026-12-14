const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Keep Metro lighter on Windows — full worker pool + static web SSR OOMs the heap.
config.maxWorkers = 2;

// Worklets 0.13 (bundled in Expo Go SDK 58) needs inlineRequires in Expo apps.
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({
    transform: {
      inlineRequires: true,
    },
  }),
};

module.exports = withNativeWind(config, { input: "./global.css" });
