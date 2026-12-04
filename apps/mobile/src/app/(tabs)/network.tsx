import { useState } from "react";
import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { founders, findFounder } from "@ysb/shared";
import { act, useDemo } from "../../lib/store";
import { Avatar, Badge, Button, Card, Chip, Empty, Row, Screen, T } from "../../components/ui";

export default function NetworkTab() {
  const { s, set, persona } = useDemo();
  const [tab, setTab] = useState<"Connections" | "Requests" | "Discover">("Connections");
  const others = founders.filter((f) => f.id !== persona?.founderId);
  const connected = others.filter((f) => s.connections[f.id] === "accepted");
  const suggestions = others.filter((f) => !s.connections[f.id]);
  const Person = ({ id, children, sub }: { id: string; children?: React.ReactNode; sub?: string }) => {
    const f = findFounder(id)!;
    return (
      <Card onPress={() => router.push(`/founders/${f.slug}`)}>
        <Row gap={12}><Avatar name={f.name} size={44} /><View style={{ flex: 1 }}><T v="h3">{f.name}</T><T v="small" numberOfLines={1}>{sub ?? f.headline}</T></View></Row>
        {children && <Row style={{ marginTop: 12, justifyContent: "flex-end" }}>{children}</Row>}
      </Card>
    );
  };
  return (
    <Screen>
      <T v="h1">Network</T>
      <T v="small">Messaging opens only after a connection is accepted. Members under 18 can't be contacted directly.</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Chip label={`Connections ${connected.length}`} active={tab === "Connections"} onPress={() => setTab("Connections")} />
        <Chip label={`Requests ${s.incoming.length}`} active={tab === "Requests"} onPress={() => setTab("Requests")} />
        <Chip label="Discover" active={tab === "Discover"} onPress={() => setTab("Discover")} />
      </ScrollView>
      {tab === "Connections" && (connected.length ? connected.map((f) => <Person key={f.id} id={f.id} />) : <Empty title="No connections yet" body="Discover founders with shared interests." />)}
      {tab === "Requests" && (s.incoming.length ? s.incoming.map((id) => (
        <Person key={id} id={id}>
          <Button small variant="outline" title="Decline" onPress={() => set(act.respond(id, false))} />
          <Button small title="Accept" onPress={() => set(act.respond(id, true))} />
        </Person>
      )) : <Empty title="No pending requests" body="You're all caught up." />)}
      {tab === "Discover" && suggestions.slice(0, 10).map((f) => (
        <Person key={f.id} id={f.id} sub={`${f.headline}${f.openToCofounder ? " · open to co-founders" : ""}`}>
          {s.connections[f.id] === "pending" ? <Badge label="Pending" tone="amber" /> : <Button small title="Connect" onPress={() => set(act.connect(f.id))} />}
        </Person>
      ))}
    </Screen>
  );
}
