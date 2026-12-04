import { useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { Search, Users, Building2, HeartHandshake, Sparkles, Trophy, CalendarDays as BookOpen } from "lucide-react-native";
import { colors, founders, businesses, mentors, opportunities, divisions, districtById } from "@ysb/shared";
import { BusinessRow, FounderRow, OpportunityRow } from "../../components/cards";
import { Avatar, Badge, Button, Card, Chip, Empty, Input, Row, Screen, T } from "../../components/ui";

type Tab = "Founders" | "Startups" | "Mentors" | "Opportunities";
export default function Explore() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<Tab>("Founders");
  const [div, setDiv] = useState("");
  const m = (...f: string[]) => !q || f.join(" ").toLowerCase().includes(q.toLowerCase());
  const inDiv = (d: string) => !div || districtById(d)?.divisionId === div;
  const results = useMemo(() => ({
    Founders: founders.filter((f) => m(f.name, f.headline, f.skills.join(" ")) && inDiv(f.districtId)),
    Startups: businesses.filter((b) => m(b.name, b.tagline, b.category) && inDiv(b.districtId)),
    Mentors: mentors.filter((x) => m(x.name, x.title, x.expertise.join(" ")) && inDiv(x.districtId)),
    Opportunities: opportunities.filter((o) => m(o.title, o.org, o.type)),
  }), [q, div]);
  const list = results[tab];
  return (
    <Screen>
      <T v="h1">Explore</T>
      <View style={{ justifyContent: "center" }}>
        <Input value={q} onChangeText={setQ} placeholder="Search the ecosystem" style={{ paddingLeft: 40 }} accessibilityLabel="Search" />
        <View style={{ position: "absolute", left: 14 }}><Search size={18} color={colors.ink[400]} /></View>
      </View>
      {!q && (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {[["Founders", Users, "/founders"], ["Startups", Building2, "/startups"], ["Mentors", HeartHandshake, "/mentorship"], ["Opportunities", Sparkles, "/opportunities"], ["Awards", Trophy, "/awards"], ["Events", BookOpen, "/events"]].map(([l, I, h]) => {
            const Icon = I as typeof Users;
            return (
              <Card key={l as string} onPress={() => router.push(h as never)} style={{ width: "48%", flexGrow: 1, gap: 10 }}>
                <Icon size={20} color={colors.brand[700]} />
                <T v="h3">{l as string}</T>
              </Card>
            );
          })}
        </View>
      )}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {(["Founders", "Startups", "Mentors", "Opportunities"] as Tab[]).map((t) => <Chip key={t} label={`${t} ${results[t].length}`} active={tab === t} onPress={() => setTab(t)} />)}
      </ScrollView>
      {tab !== "Opportunities" && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          <Chip label="All divisions" active={!div} onPress={() => setDiv("")} />
          {divisions.map((d) => <Chip key={d.id} label={d.name} active={div === d.id} onPress={() => setDiv(d.id)} />)}
        </ScrollView>
      )}
      {!list.length && <Empty title="No matches" body="Try another name, sector or division." action={<Button small variant="outline" title="Clear" onPress={() => { setQ(""); setDiv(""); }} />} />}
      {tab === "Founders" && results.Founders.slice(0, 12).map((f) => <FounderRow key={f.id} f={f} />)}
      {tab === "Startups" && results.Startups.map((b) => <BusinessRow key={b.id} b={b} />)}
      {tab === "Mentors" && results.Mentors.map((x) => (
        <Card key={x.id} onPress={() => router.push("/mentorship")}>
          <Row gap={12}><Avatar name={x.name} size={44} /><View style={{ flex: 1 }}><T v="h3">{x.name}</T><T v="small">{x.title}</T></View><Badge label={x.availability === "open" ? "Open" : x.availability === "limited" ? "Limited" : "Paused"} tone={x.availability === "open" ? "green" : "amber"} /></Row>
        </Card>
      ))}
      {tab === "Opportunities" && results.Opportunities.map((o) => <OpportunityRow key={o.id} o={o} />)}
    </Screen>
  );
}
