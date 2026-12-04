// Splash: brand moment, then route by onboarding/auth state.
import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { router } from "expo-router";
import { colors } from "@ysb/shared";
import { useDemo } from "../lib/store";
import { Mark, T, font } from "../components/ui";

export default function Splash() {
  const { s, ready } = useDemo();
  const fade = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [fade]);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => router.replace(!s.onboarded ? "/onboarding" : !s.personaId ? "/auth" : "/home"), 1100);
    return () => clearTimeout(t);
  }, [ready, s.onboarded, s.personaId]);
  return (
    <View style={{ flex: 1, backgroundColor: colors.brand[800], alignItems: "center", justifyContent: "center" }}>
      <Animated.View style={{ opacity: fade, alignItems: "center", gap: 18, transform: [{ translateY: fade.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }}>
        <Mark size={72} inverted />
        <View style={{ alignItems: "center", gap: 4 }}>
          <T v="h2" style={{ color: "#fff" }}>Youth Startup Bangladesh</T>
          <T v="small" style={{ color: "rgba(255,255,255,0.7)" }}>Where Young Ideas Become Ventures</T>
          <T v="small" style={{ color: "rgba(255,255,255,0.55)", fontFamily: font.bn, marginTop: 2 }}>যেখানে তরুণদের আইডিয়া হয়ে ওঠে উদ্যোগ</T>
        </View>
      </Animated.View>
    </View>
  );
}
