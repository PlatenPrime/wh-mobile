import { Stack } from "expo-router";

export default function ArtsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[artikul]" options={{ headerShown: false }} />
    </Stack>
  );
}
