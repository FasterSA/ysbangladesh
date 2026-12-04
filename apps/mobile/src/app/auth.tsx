import { useState } from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { colors, personas, roleLabels } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Avatar, Button, Card, Input, Mark, Row, Screen, T } from "../components/ui";

export default function Auth() {
  const { set } = useDemo();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const go = (id: string) => {
    set(act.login(id));
    router.replace("/home");
  };
  return (
    <Screen>
      <Row gap={10} style={{ marginTop: 8 }}><Mark size={36} /><T v="h3">Youth Startup Bangladesh</T></Row>
      <T v="h1" style={{ marginTop: 8 }}>{mode === "login" ? "Welcome back" : "Create your account"}</T>
      <View style={{ flexDirection: "row", backgroundColor: colors.ink[100], borderRadius: 12, padding: 4 }}>
        {(["login", "register"] as const).map((m) => (
          <Pressable key={m} onPress={() => { setMode(m); setErr(""); }} style={{ flex: 1, paddingVertical: 10, borderRadius: 9, backgroundColor: mode === m ? "#fff" : "transparent", alignItems: "center" }}>
            <T v="small" style={{ color: colors.ink[900], fontFamily: "Inter_600SemiBold" }}>{m === "login" ? "Log in" : "Register"}</T>
          </Pressable>
        ))}
      </View>
      {mode === "register" && <Input label="Full name" value={name} onChangeText={setName} autoComplete="name" />}
      <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="nusrat@demo.ysb" />
      <Input label="Password" value={pw} onChangeText={setPw} secureTextEntry error={err} />
      <Button
        title={mode === "login" ? "Log in" : "Continue"}
        onPress={() => {
          if (mode === "register") {
            if (name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(email) || pw.length < 8) return setErr("Enter your name, a valid email and an 8+ character password.");
            return router.push("/role");
          }
          const p = personas.find((x) => x.email === email.trim().toLowerCase());
          if (!p || pw !== "demo1234") return setErr("Email or password is incorrect. Demo password: demo1234");
          go(p.id);
        }}
      />
      <T v="eyebrow" style={{ marginTop: 12 }}>Or explore with a demo account</T>
      <Card style={{ padding: 0 }}>
        {personas.slice(0, 6).map((p, i) => (
          <Pressable key={p.id} onPress={() => go(p.id)} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderTopWidth: i ? 1 : 0, borderTopColor: colors.ink[100] }}>
            <Avatar name={p.name} size={36} />
            <View style={{ flex: 1 }}><T v="h3">{roleLabels[p.roles[0]]}</T><T v="small">{p.name}</T></View>
            <ChevronRight size={18} color={colors.ink[400]} />
          </Pressable>
        ))}
      </Card>
      <T v="small" style={{ textAlign: "center" }}>Authentication is simulated. Nothing leaves this device.</T>
    </Screen>
  );
}
