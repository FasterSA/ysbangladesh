import { useState } from "react";
import { ScrollView } from "react-native";
import { events, daysUntil } from "@ysb/shared";
import { useDemo } from "../../lib/store";
import { EventRow } from "../../components/cards";
import { Chip, Empty, Screen, T } from "../../components/ui";

export default function EventsTab() {
  const { s } = useDemo();
  const [f, setF] = useState<"Upcoming" | "Registered" | "Online" | "Past">("Upcoming");
  const list = events
    .filter((e) => (f === "Past" ? daysUntil(e.date) < 0 : daysUntil(e.date) >= 0))
    .filter((e) => (f === "Registered" ? !!s.eventRegs[e.slug] : f === "Online" ? e.mode !== "In person" : true))
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <Screen>
      <T v="h1">Events</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {(["Upcoming", "Registered", "Online", "Past"] as const).map((x) => <Chip key={x} label={x} active={f === x} onPress={() => setF(x)} />)}
      </ScrollView>
      {list.length ? list.map((e) => <EventRow key={e.id} e={e} />) : <Empty title="Nothing here yet" body="Register for an event to see it here." />}
    </Screen>
  );
}
