import { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Check, GraduationCap, Rocket, HeartHandshake, LineChart, School } from "lucide-react-native";
import { colors, type Role } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Button, Screen, T } from "../components/ui";

const roles: { r: Role; t: string; b: string; I: typeof Rocket; p: string }[] = [
  { r: "student", t: "Student", b: "Campus clubs, learning, competitions", I: GraduationCap, p: "p-student" },
  { r: "founder", t: "Founder", b: "Profile, ventures, network", I: Rocket, p: "p-founder" },
  { r: "mentor", t: "Mentor", b: "Share expertise, manage requests", I: HeartHandshake, p: "p-mentor" },
  { r: "investor", t: "Investor", b: "Discover verified startups", I: LineChart, p: "p-investor" },
  { r: "club_admin", t: "Club executive", b: "Members, Startup Market, reports", I: School, p: "p-club" },
];
export default function RoleSelect() {
  const { set } = useDemo();
  const [picked, setPicked] = useState<Role[]>([]);
  return (
    <Screen edges={["bottom"]}>
      <T v="body">Pick every role that fits — you can switch between them later.</T>
      {roles.map((x) => {
        const on = picked.includes(x.r);
        return (
          <Pressable key={x.r} onPress={() => setPicked((p) => (on ? p.filter((y) => y !== x.r) : [...p, x.r]))} accessibilityState={{ selected: on }} style={{ flexDirection: "row", gap: 14, alignItems: "center", padding: 16, borderRadius: 14, borderWidth: on ? 2 : 1, borderColor: on ? colors.brand[600] : colors.border, backgroundColor: on ? colors.brand[50] : "#fff" }}>
            <x.I size={22} color={colors.brand[700]} />
            <View style={{ flex: 1 }}><T v="h3">{x.t}</T><T v="small">{x.b}</T></View>
            {on && <Check size={18} color={colors.brand[700]} />}
          </Pressable>
        );
      })}
      <Button title="Continue" disabled={!picked.length} onPress={() => { const first = roles.find((x) => x.r === picked[0])!; set(act.login(first.p)); router.replace("/home"); }} />
      <T v="small" style={{ textAlign: "center" }}>Prototype: you'll continue with a sample account for your first role.</T>
    </Screen>
  );
}
