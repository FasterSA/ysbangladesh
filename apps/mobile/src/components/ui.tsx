import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type PressableProps, type StyleProp, type TextInputProps, type TextStyle, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { BadgeCheck } from "lucide-react-native";
import { colors, radii, initials, type VerificationStatus } from "@ysb/shared";

export const font = { regular: "Inter_400Regular", medium: "Inter_500Medium", semibold: "Inter_600SemiBold", bn: "HindSiliguri_500Medium" };

type Variant = "display" | "h1" | "h2" | "h3" | "body" | "small" | "caption" | "eyebrow";
const tv: Record<Variant, TextStyle> = {
  display: { fontFamily: font.semibold, fontSize: 34, lineHeight: 38, letterSpacing: -1, color: colors.ink[900] },
  h1: { fontFamily: font.semibold, fontSize: 26, lineHeight: 32, letterSpacing: -0.6, color: colors.ink[900] },
  h2: { fontFamily: font.semibold, fontSize: 20, lineHeight: 26, letterSpacing: -0.3, color: colors.ink[900] },
  h3: { fontFamily: font.semibold, fontSize: 16, lineHeight: 22, color: colors.ink[900] },
  body: { fontFamily: font.regular, fontSize: 15, lineHeight: 22, color: colors.ink[700] },
  small: { fontFamily: font.regular, fontSize: 13, lineHeight: 18, color: colors.ink[500] },
  caption: { fontFamily: font.medium, fontSize: 11, lineHeight: 14, color: colors.ink[500] },
  eyebrow: { fontFamily: font.semibold, fontSize: 11, lineHeight: 14, letterSpacing: 0.9, textTransform: "uppercase", color: colors.brand[700] },
};
export function T({ v = "body", style, children, numberOfLines }: { v?: Variant; style?: StyleProp<TextStyle>; children: ReactNode; numberOfLines?: number }) {
  return (
    <Text style={[tv[v], style]} numberOfLines={numberOfLines}>
      {children}
    </Text>
  );
}

export function Screen({ children, scroll = true, padded = true, edges = ["top"] }: { children: ReactNode; scroll?: boolean; padded?: boolean; edges?: ("top" | "bottom")[] }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={edges}>
      {scroll ? (
        <ScrollView contentContainerStyle={[padded && { padding: 20, paddingBottom: 40 }, { gap: 16 }]} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, padded && { padding: 20 }]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const base = [s.card, style];
  return onPress ? (
    <Pressable onPress={onPress} style={({ pressed }) => [...base, pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] }]} accessibilityRole="button">
      {children}
    </Pressable>
  ) : (
    <View style={base}>{children}</View>
  );
}

type BtnV = "primary" | "outline" | "ghost" | "secondary" | "light";
export function Button({ title, onPress, variant = "primary", icon, loading, disabled, style, small }: { title: string; onPress?: PressableProps["onPress"]; variant?: BtnV; icon?: ReactNode; loading?: boolean; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean }) {
  const bg = { primary: colors.brand[600], outline: colors.white, ghost: "transparent", secondary: colors.brand[50], light: colors.white }[variant];
  const fg = { primary: colors.white, outline: colors.ink[900], ghost: colors.ink[700], secondary: colors.brand[800], light: colors.brand[800] }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [s.btn, small && { height: 36, paddingHorizontal: 12 }, { backgroundColor: bg }, variant === "outline" && { borderWidth: 1, borderColor: colors.border }, (pressed || disabled) && { opacity: disabled ? 0.5 : 0.85 }, style]}
    >
      {loading ? <ActivityIndicator color={fg} /> : icon}
      <Text style={{ color: fg, fontFamily: font.semibold, fontSize: small ? 13 : 15 }}>{title}</Text>
    </Pressable>
  );
}

const badgeTones = {
  neutral: [colors.ink[100], colors.ink[700]],
  green: [colors.brand[50], colors.brand[700]],
  amber: ["#FFFBEB", colors.warningText],
  red: ["#FEF2F2", colors.error],
  outline: [colors.white, colors.ink[700]],
} as const;
export function Badge({ label, tone = "neutral" }: { label: string; tone?: keyof typeof badgeTones }) {
  const [bg, fg] = badgeTones[tone];
  return (
    <View style={[s.badge, { backgroundColor: bg }, tone === "outline" && { borderWidth: 1, borderColor: colors.border }]}>
      <Text style={{ color: fg, fontFamily: font.medium, fontSize: 11 }}>{label}</Text>
    </View>
  );
}

const palette = [[colors.brand[100], colors.brand[800]], ["#E7EEF7", "#1E3A5F"], ["#F3EEE4", "#6B4E16"], ["#EAF0EC", "#24513A"], ["#EFEAF5", "#4B3670"], ["#F6E9E7", "#7A2E25"]];
const hash = (x: string) => [...x].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const [bg, fg] = palette[hash(name) % palette.length];
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: fg, fontFamily: font.semibold, fontSize: size * 0.36 }}>{initials(name)}</Text>
    </View>
  );
}
export function Logo({ name, size = 44 }: { name: string; size?: number }) {
  const tones = [colors.brand[700], colors.navy, "#1E3A5F", "#6B4E16", "#24513A", "#7A2E25"];
  return (
    <View style={{ width: size, height: size, borderRadius: 12, backgroundColor: tones[hash(name) % 6], alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: "#fff", fontFamily: font.semibold, fontSize: size * 0.42 }}>{name[0]}</Text>
    </View>
  );
}

export function Verified({ status }: { status: VerificationStatus }) {
  if (status !== "verified") return null;
  return <BadgeCheck size={16} color={colors.white} fill={colors.brand[600]} accessibilityLabel="Verified" />;
}

export function Input({ label, error, style, ...rest }: TextInputProps & { label?: string; error?: string }) {
  return (
    <View style={{ gap: 6 }}>
      {label && <T v="small" style={{ color: colors.ink[700], fontFamily: font.medium }}>{label}</T>}
      <TextInput placeholderTextColor={colors.ink[400]} style={[s.input, !!error && { borderColor: colors.error }, style]} {...rest} />
      {error && <T v="small" style={{ color: colors.error }}>{error}</T>}
    </View>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: active }} style={[s.chip, active && { backgroundColor: colors.navy, borderColor: colors.navy }]}>
      <Text style={{ color: active ? colors.white : colors.ink[700], fontFamily: font.medium, fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 8 }}>
      <T v="h2">{title}</T>
      {action && (
        <Pressable onPress={onAction} hitSlop={8}>
          <T v="small" style={{ color: colors.brand[700], fontFamily: font.semibold }}>{action}</T>
        </Pressable>
      )}
    </View>
  );
}

export function Empty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <View style={[s.card, { alignItems: "center", paddingVertical: 32, borderStyle: "dashed" }]}>
      <T v="h3">{title}</T>
      <T v="small" style={{ textAlign: "center", marginTop: 4 }}>{body}</T>
      {action && <View style={{ marginTop: 16 }}>{action}</View>}
    </View>
  );
}

export function Row({ children, gap = 8, style }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: "row", alignItems: "center", gap }, style]}>{children}</View>;
}

/** YSB mark — sprout "Y" with the flag's red sun. */
export function Mark({ size = 40, inverted }: { size?: number; inverted?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Rect width={32} height={32} rx={8} fill={inverted ? "#fff" : colors.brand[600]} />
      <Path d="M16 25V15.5M16 15.5L9.5 9M16 15.5L22.5 9" stroke={inverted ? colors.brand[800] : "#fff"} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx={23.5} cy={8} r={2.6} fill={colors.signal} />
    </Svg>
  );
}

/** Delta-line cover used in place of photography in the prototype. */
export function Cover({ seed, height = 120, dark }: { seed: string; height?: number; dark?: boolean }) {
  const h = hash(seed);
  return (
    <View style={{ height, backgroundColor: dark ? colors.brand[800] : "#ECF5EF", overflow: "hidden" }}>
      <Svg width="100%" height="100%" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 6 }, (_, i) => (
          <Path key={i} d={`M-20 ${20 + i * 24 + (h % 9)} C 90 ${(i * 31 + h) % 60}, 180 ${80 + ((i * 17 + h) % 70)}, 420 ${10 + i * 26}`} stroke={dark ? colors.brand[300] : colors.brand[600]} strokeOpacity={dark ? 0.25 : 0.18} strokeWidth={1.2} fill="none" />
        ))}
        <Circle cx={330 + (h % 40)} cy={40} r={8} fill={dark ? colors.signal : colors.brand[600]} fillOpacity={dark ? 0.9 : 0.15} />
      </Svg>
    </View>
  );
}

export function DemoBanner() {
  return (
    <View style={{ backgroundColor: "#FFFBEB", borderColor: "#FDE68A", borderWidth: 1, borderRadius: 10, padding: 10 }}>
      <T v="small" style={{ color: colors.warningText }}>Prototype · fictional demo data · actions are saved only on this device.</T>
    </View>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: radii.md + 2, borderWidth: 1, borderColor: colors.border, padding: 16 },
  btn: { height: 48, borderRadius: 12, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: "flex-start" },
  input: { height: 48, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, fontFamily: font.regular, fontSize: 15, color: colors.ink[900], backgroundColor: colors.white },
  chip: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.white, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 },
});
