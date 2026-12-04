import { Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Bell, Search, ArrowRight } from "lucide-react-native";
import { colors, events, founders, opportunities, stories, daysUntil, formatDate } from "@ysb/shared";
import { useDemo } from "../../lib/store";
import { EventRow, FounderRow, OpportunityRow } from "../../components/cards";
import { Card, Cover, DemoBanner, Row, Screen, SectionHeader, T, font } from "../../components/ui";

export default function HomeFeed() {
  const { s, persona } = useDemo();
  const unread = s.notifications.filter((n) => !n.read).length;
  const upcoming = events.filter((e) => daysUntil(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  return (
    <Screen>
      <Row style={{ justifyContent: "space-between" }}>
        <View>
          <T v="small">Good to see you</T>
          <T v="h1">{persona?.name.split(" ")[0] ?? "Welcome"}</T>
        </View>
        <Pressable onPress={() => router.push("/notifications")} accessibilityLabel={`Notifications, ${unread} unread`} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: "#fff", borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center" }}>
          <Bell size={20} color={colors.ink[900]} />
          {unread > 0 && <View style={{ position: "absolute", top: 8, right: 9, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.signal, borderWidth: 2, borderColor: "#fff" }} />}
        </Pressable>
      </Row>
      <Pressable onPress={() => router.push("/explore")} style={{ flexDirection: "row", alignItems: "center", gap: 10, height: 48, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: "#fff", paddingHorizontal: 14 }}>
        <Search size={18} color={colors.ink[400]} />
        <T v="body" style={{ color: colors.ink[400] }}>Search founders, startups, events…</T>
      </Pressable>
      <DemoBanner />
      <Card onPress={() => router.push("/awards")} style={{ padding: 0, overflow: "hidden", borderColor: colors.brand[800] }}>
        <Cover seed="awards-27" dark height={96} />
        <View style={{ padding: 16, backgroundColor: colors.brand[800], gap: 4 }}>
          <T v="eyebrow" style={{ color: colors.brand[300] }}>Nominations open</T>
          <T v="h2" style={{ color: "#fff" }}>National Youth Startup Awards 2027</T>
          <Row gap={6}><T v="small" style={{ color: "rgba(255,255,255,0.75)" }}>12 categories · closes 15 Jan</T><ArrowRight size={14} color={colors.brand[300]} /></Row>
        </View>
      </Card>
      <SectionHeader title="Upcoming events" action="See all" onAction={() => router.push("/events")} />
      {upcoming.map((e) => <EventRow key={e.id} e={e} />)}
      <SectionHeader title="Founders to meet" action="Directory" onAction={() => router.push("/founders")} />
      {[founders[3], founders[10]].map((f) => <FounderRow key={f.id} f={f} />)}
      <SectionHeader title="Founder stories" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }} style={{ marginHorizontal: -20 }}>
        <View style={{ width: 8 }} />
        {stories.slice(0, 4).map((st, i) => (
          <Card key={st.id} style={{ width: 260, padding: 0, overflow: "hidden" }}>
            <Cover seed={st.slug} dark={i === 0} height={110} />
            <View style={{ padding: 14, gap: 4 }}>
              <T v="eyebrow">{st.category}</T>
              <T v="h3" numberOfLines={2}>{st.title}</T>
              <T v="small">{formatDate(st.date)} · {st.minutes} min</T>
            </View>
          </Card>
        ))}
        <View style={{ width: 8 }} />
      </ScrollView>
      <SectionHeader title="Opportunities for you" action="All" onAction={() => router.push("/opportunities")} />
      {opportunities.slice(1, 3).map((o) => <OpportunityRow key={o.id} o={o} />)}
      <T v="small" style={{ textAlign: "center", fontFamily: font.regular }}>You're all caught up.</T>
    </Screen>
  );
}
