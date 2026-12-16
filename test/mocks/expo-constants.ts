import { DEFAULT_SERVER_URL } from "../../constants/default-server-url.js";

/** Vitest stub: avoid loading react-native via real `expo-constants`. */
export default {
  expoConfig: {
    extra: {
      serverUrl:
        process.env.EXPO_PUBLIC_SERVER_URL?.trim() || DEFAULT_SERVER_URL,
    },
  },
};
