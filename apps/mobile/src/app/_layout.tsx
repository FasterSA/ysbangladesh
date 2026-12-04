import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_500Medium } from "@expo-google-fonts/inter/500Medium";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { HindSiliguri_500Medium } from "@expo-google-fonts/hind-siliguri/500Medium";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";
import { colors } from "@ysb/shared";
import { DemoProvider } from "../lib/store";
import { DialogHost } from "../lib/dialog";

export default function RootLayout() {
  const [loaded] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, HindSiliguri_500Medium });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.brand[800] }} />;
  return (
    <SafeAreaProvider>
      <DemoProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerTintColor: colors.ink[900],
            headerTitleStyle: { fontFamily: "Inter_600SemiBold", fontSize: 16 },
            headerShadowVisible: false,
            headerStyle: { backgroundColor: colors.background },
            contentStyle: { backgroundColor: colors.background },
            headerBackButtonDisplayMode: "minimal",
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
          <Stack.Screen name="auth" options={{ headerShown: false }} />
          <Stack.Screen name="role" options={{ title: "Choose your role" }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="founders/index" options={{ title: "Founder Directory" }} />
          <Stack.Screen name="founders/[slug]" options={{ title: "" }} />
          <Stack.Screen name="startups/index" options={{ title: "Startup Directory" }} />
          <Stack.Screen name="startups/[slug]" options={{ title: "" }} />
          <Stack.Screen name="events/[slug]" options={{ title: "" }} />
          <Stack.Screen name="awards" options={{ title: "Startup Awards 2027" }} />
          <Stack.Screen name="mentorship" options={{ title: "Mentorship" }} />
          <Stack.Screen name="opportunities" options={{ title: "Opportunities" }} />
          <Stack.Screen name="notifications" options={{ title: "Notifications" }} />
          <Stack.Screen name="settings" options={{ title: "Settings" }} />
        </Stack>
        <DialogHost />
      </DemoProvider>
    </SafeAreaProvider>
  );
}
