import { alert } from "../../lib/dialog";
import { View } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { CalendarDays, Clock, MapPin } from "lucide-react-native";
import { colors, events, daysUntil, formatBDT, formatDate, placeLabel } from "@ysb/shared";
import { act, useDemo } from "../../lib/store";
import { Avatar, Badge, Button, Card, Cover, Row, Screen, T } from "../../components/ui";

export default function EventDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { s, set, persona } = useDemo();
  const e = events.find((x) => x.slug === slug);
  if (!e) return <Screen><T v="h2">Event not found</T></Screen>;
  const reg = s.eventRegs[e.slug];
  const past = daysUntil(e.date) < 0;
  const full = e.registered >= e.capacity;
  return (
    <Screen padded={false} edges={["bottom"]}>
      <Stack.Screen options={{ title: e.type }} />
      <View style={{ backgroundColor: colors.navy }}>
        <Cover seed={e.slug} dark height={90} />
        <View style={{ padding: 20, gap: 8 }}>
          <Badge label={`${e.type} · ${e.mode}`} tone="green" />
          <T v="h1" style={{ color: "#fff" }}>{e.title}</T>
          <Row gap={6}><CalendarDays size={14} color="#ffffffb0" /><T v="small" style={{ color: "#ffffffcc" }}>{formatDate(e.date)}</T></Row>
          <Row gap={6}><Clock size={14} color="#ffffffb0" /><T v="small" style={{ color: "#ffffffcc" }}>{e.time}</T></Row>
          <Row gap={6}><MapPin size={14} color="#ffffffb0" /><T v="small" style={{ color: "#ffffffcc" }}>{e.mode === "Online" ? "Online" : placeLabel(e.districtId)}</T></Row>
        </View>
      </View>
      <View style={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <Card style={{ gap: 12 }}>
          <Row style={{ justifyContent: "space-between" }}><T v="h2">{e.feeBDT ? formatBDT(e.feeBDT) : "Free"}</T><T v="small">{e.registered}/{e.capacity} registered</T></Row>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: colors.ink[100] }}><View style={{ height: 6, borderRadius: 3, backgroundColor: colors.brand[600], width: `${Math.min(100, (e.registered / e.capacity) * 100)}%` }} /></View>
          {past ? <Badge label="This event has ended" /> : reg ? (
            <>
              <Badge label={`You're ${reg.toLowerCase()}`} tone="green" />
              <Button variant="outline" title="Cancel registration" onPress={() => alert("Cancel registration?", "Your seat goes to the waitlist.", [{ text: "Keep" }, { text: "Cancel it", style: "destructive", onPress: () => set(act.unregister(e.slug)) }])} />
            </>
          ) : (
            <Button title={full ? "Join waitlist" : "Register"} onPress={() => {
              if (!persona) return alert("Log in required");
              alert("Confirm registration", `${e.eligibility}\n\nUnder 18? A guardian must consent.`, [{ text: "Cancel" }, { text: "Confirm", onPress: () => set(act.register(e.slug, e.title, full)) }]);
            }} />
          )}
          {e.feeBDT > 0 && <T v="small" style={{ color: colors.warningText }}>Payment is not processed in the prototype.</T>}
        </Card>
        <Card style={{ gap: 8 }}><T v="h3">About</T><T v="body">{e.summary}</T></Card>
        <Card style={{ gap: 10 }}>
          <T v="h3">Agenda</T>
          {e.agenda.map((a) => <Row key={a.time + a.title} gap={14}><T v="small" style={{ width: 48 }}>{a.time}</T><T v="body" style={{ flex: 1 }}>{a.title}</T></Row>)}
        </Card>
        {e.speakers.length > 0 && <Card style={{ gap: 12 }}><T v="h3">Speakers</T>{e.speakers.map((sp) => <Row key={sp.name} gap={10}><Avatar name={sp.name} size={36} /><View><T v="body" style={{ color: colors.ink[900] }}>{sp.name}</T><T v="small">{sp.role}</T></View></Row>)}</Card>}
      </View>
    </Screen>
  );
}
