import { alert } from "../lib/dialog";
import { View } from "react-native";
import { mentors, colors } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Avatar, Badge, Button, Card, Row, Screen, SectionHeader, T } from "../components/ui";

export default function Mentorship() {
  const { s, set } = useDemo();
  return (
    <Screen edges={["bottom"]}>
      <T v="small">Mentors volunteer their time and decide which requests to accept.</T>
      {s.mentorship.length > 0 && (
        <>
          <SectionHeader title="My requests" />
          {s.mentorship.map((r) => { const m = mentors.find((x) => x.id === r.mentorId)!; return <Card key={r.id}><Row gap={10}><Avatar name={m.name} size={36} /><View style={{ flex: 1 }}><T v="h3">{m.name}</T><T v="small">{r.topic}</T></View><Badge label={r.status} tone={r.status === "Scheduled" ? "green" : "amber"} /></Row></Card>; })}
        </>
      )}
      <SectionHeader title="Find a mentor" />
      {mentors.map((m) => {
        const has = s.mentorship.some((r) => r.mentorId === m.id);
        return (
          <Card key={m.id} style={{ gap: 10 }}>
            <Row gap={12}><Avatar name={m.name} size={44} /><View style={{ flex: 1 }}><T v="h3">{m.name}</T><T v="small">{m.title} · {m.years} yrs</T></View></Row>
            <Row gap={6} style={{ flexWrap: "wrap" }}>{m.expertise.map((e) => <Badge key={e} label={e} tone="outline" />)}</Row>
            {has ? <Badge label="Request sent" tone="green" /> : (
              <Button small variant={m.availability === "paused" ? "outline" : "primary"} disabled={m.availability === "paused"} title={m.availability === "paused" ? "Not accepting requests" : `Request · ${m.topics[0]}`}
                onPress={() => alert(`Request ${m.name}?`, `Topic: ${m.topics[0]}. They'll review your profile and venture.`, [{ text: "Cancel" }, { text: "Send", onPress: () => set(act.requestMentor(m.id, m.topics[0], m.name)) }])} />
            )}
          </Card>
        );
      })}
      <View style={{ height: 8, backgroundColor: colors.background }} />
    </Screen>
  );
}
