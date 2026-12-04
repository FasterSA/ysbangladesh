import { alert } from "../lib/dialog";
import { Switch, View } from "react-native";
import { router } from "expo-router";
import { colors } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Button, Card, Chip, Row, Screen, SectionHeader, T } from "../components/ui";

export default function Settings() {
  const { s, set, reset, persona } = useDemo();
  return (
    <Screen edges={["bottom"]}>
      <SectionHeader title="Account" />
      <Card style={{ gap: 4 }}><T v="h3">{persona?.name}</T><T v="small">{persona?.email} · private</T></Card>
      <SectionHeader title="Language" />
      <Row gap={8}><Chip label="English" active={s.lang === "en"} onPress={() => set(act.setLang("en"))} /><Chip label="বাংলা" active={s.lang === "bn"} onPress={() => set(act.setLang("bn"))} /></Row>
      <T v="small">Bangla UI strings are translation-ready; the mobile prototype translates headings on the web app first.</T>
      <SectionHeader title="Notifications" />
      <Card>
        <Row style={{ justifyContent: "space-between" }}>
          <View style={{ flex: 1 }}><T v="h3">Push notifications</T><T v="small">Requires a push service (not configured in the prototype)</T></View>
          <Switch value={s.pushEnabled} onValueChange={(v) => { set(act.setPush(v)); if (v) alert("Saved", "Preference stored; delivery needs Expo push credentials."); }} trackColor={{ true: colors.brand[600], false: colors.ink[300] }} />
        </Row>
      </Card>
      <SectionHeader title="Privacy & safety" />
      <Card style={{ gap: 6 }}><T v="body">Your email and phone are never public. Members under 18 have private profiles and can't receive direct messages from adults.</T></Card>
      <Button variant="outline" title="Reset demo data" onPress={() => alert("Reset demo data?", "Clears everything saved on this device.", [{ text: "Cancel" }, { text: "Reset", style: "destructive", onPress: () => { reset(); router.replace("/auth"); } }])} />
    </Screen>
  );
}
