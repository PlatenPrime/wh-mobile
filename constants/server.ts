import Constants from "expo-constants";

import { DEFAULT_SERVER_URL } from "@/constants/default-server-url.js";

/**
 * API base from Expo config (`extra.serverUrl`).
 * Set locally via `.env` → `EXPO_PUBLIC_SERVER_URL` (see `.env.example`).
 * Without `.env`, app.config uses production default.
 */
export const SERVER_URL =
  typeof Constants.expoConfig?.extra?.serverUrl === "string" &&
  Constants.expoConfig.extra.serverUrl.trim().length > 0
    ? Constants.expoConfig.extra.serverUrl.trim()
    : DEFAULT_SERVER_URL;
