import { alert } from "../../lib/dialog";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { Bell, Trophy, HeartHandshake, Sparkles, Settings, ChevronRight, LogOut, Building2, Repeat } from "lucide-react-native";
import { colors, businesses, findFounder, roleLabels, stageLabels } from "@ysb/shared";
import { act, useDemo } from "../../lib/store";
import { Avatar, Badge, Card, Logo, Row, Screen, SectionHeader, T, Verified } from "../../components/ui";

export default function MyDashboard() {
  const { s, set, persona } = useDemo();
  if (!persona) return null;
  const f = persona.founderId ? findFounder(persona.founderId) : undefined;
  const biz = f ? businesses.filter((b) => b.founderIds.includes(f.id)) : [];
  const stats = [
    ["Connections", Object.values(s.connections).filter((c) => c === "accepted").length],
    ["Events", Object.keys(s.eventRegs).length],
    ["Saved", s.savedOpps.length],
  ] as const;
  const links = [
    [Bell, "Notifications", "/notifications", s.notifications.filter((n) => !n.read).length],
    [HeartHandshake, "Mentorship", "/mentorship", s.mentorship.length],
    [Trophy, "Awards", "/awards", s.awardApps.length],
    [Sparkles, "Opportunities", "/opportunities", 0],
    [Settings, "Settings", "/settings", 0],
  ] as const;
  return (
    <Screen>
      <T v="eyebrow">My dashboard</T>
      <Card>
        <Row gap={14}>
          <Avatar name={persona.name} size={60} />
          <View style={{ flex: 1, gap: 2 }}>
            <Row gap={4}><T v="h2">{persona.name}</T>{f && <Verified status={f.verification} />}</Row>
            <T v="small">{persona.headline}</T>
            <View style={{ marginTop: 6 }}><Badge label={s.role ? roleLabels[s.role] : ""} tone="green" /></View>
          </View>
        </Row>
        <Row style={{ marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.ink[100], justifyContent: "space-around" }}>
          {stats.map(([l, v]) => <View key={l} style={{ alignItems: "center" }}><T v="h2">{String(v)}</T><T v="small">{l}</T></View>)}
        </Row>
      </Card>
      {persona.roles.length > 1 && (
        <Card onPress={() => { const i = persona.roles.indexOf(s.role!); const next = persona.roles[(i + 1) % persona.roles.length]; set(act.switchRole(next)); alert("Role switched", `Now viewing as ${roleLabels[next]}`); }}>
          <Row gap={10}><Repeat size={18} color={colors.brand[700]} /><T v="h3" style={{ flex: 1 }}>Switch role</T><T v="small">{persona.roles.map((r) => roleLabels[r]).join(" · ")}</T></Row>
        </Card>
      )}
      {f && (
        <>
          <SectionHeader title="My businesses" action="Directory" onAction={() => router.push("/startups")} />
          {biz.map((b) => (
            <Card key={b.id} onPress={() => router.push(`/startups/${b.slug}`)}>
              <Row gap={12}><Logo name={b.name} size={40} /><View style={{ flex: 1 }}><T v="h3">{b.name}</T><T v="small">{b.category} · {stageLabels[b.stage]}</T></View><Badge label={b.verification === "verified" ? "Verified" : "In review"} tone={b.verification === "verified" ? "green" : "amber"} /></Row>
            </Card>
          ))}
          <Card onPress={() => alert("Add a business", "Business creation is available in the web dashboard prototype. Mobile form ships next.")}>
            <Row gap={10}><Building2 size={18} color={colors.ink[500]} /><T v="body">Add another business</T></Row>
          </Card>
        </>
      )}
      <Card style={{ padding: 0 }}>
        {links.map(([I, l, h, n], i) => (
          <Pressable key={l} onPress={() => router.push(h as never)} style={{ flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderTopWidth: i ? 1 : 0, borderTopColor: colors.ink[100] }}>
            <I size={20} color={colors.ink[700]} />
            <T v="body" style={{ flex: 1, color: colors.ink[900] }}>{l}</T>
            {n > 0 && <Badge label={String(n)} tone="green" />}
            <ChevronRight size={18} color={colors.ink[300]} />
          </Pressable>
        ))}
      </Card>
      <Pressable onPress={() => { set(act.logout()); router.replace("/auth"); }} style={{ flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", padding: 12 }}>
        <LogOut size={18} color={colors.error} /><T v="body" style={{ color: colors.error }}>Log out</T>
      </Pressable>
    </Screen>
  );
}
