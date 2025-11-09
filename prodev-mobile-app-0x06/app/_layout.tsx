<<<<<<< HEAD
// app/_layout.tsx
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="search" options={{ headerShown: false }} />
      <Stack.Screen name="saved" options={{ headerShown: false }} />
      <Stack.Screen name="inbox" options={{ headerShown: false }} />
      <Stack.Screen name="profile" options={{ headerShown: false }} />
    </Stack>
  );
}


=======
import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack />;
}
>>>>>>> 7125433f95ab97337502fe819b9f0315b32d0228
