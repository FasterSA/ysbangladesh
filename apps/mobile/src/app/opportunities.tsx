import { useState } from "react";
import { ScrollView } from "react-native";
import { opportunities } from "@ysb/shared";
import { useDemo } from "../lib/store";
import { OpportunityRow } from "../components/cards";
import { Chip, Empty, Screen, T } from "../components/ui";

export default function Opportunities() {
  const { s } = useDemo();
  const [f, setF] = useState("All");
  const types = ["All", "Saved", ...new Set(opportunities.map((o) => o.type))];
  const list = opportunities.filter((o) => f === "All" || (f === "Saved" ? s.savedOpps.includes(o.slug) : o.type === f));
  return (
    <Screen edges={["bottom"]}>
      <T v="small">Listings from partners. YSB never guarantees funding or selection.</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>{types.map((t) => <Chip key={t} label={t} active={f === t} onPress={() => setF(t)} />)}</ScrollView>
      {list.length ? list.map((o) => <OpportunityRow key={o.id} o={o} />) : <Empty title="Nothing saved" body="Tap the bookmark on any opportunity." />}
    </Screen>
  );
}
