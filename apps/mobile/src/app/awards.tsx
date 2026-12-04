import { alert } from "../lib/dialog";
import { useState } from "react";
import { View } from "react-native";
import { awardCategories, awardEdition, businesses, colors, formatDate } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Badge, Button, Card, Chip, Row, Screen, SectionHeader, T } from "../components/ui";

export default function Awards() {
  const { s, set, persona } = useDemo();
  const mine = persona?.founderId ? businesses.filter((b) => b.founderIds.includes(persona.founderId!)) : [];
  const [cat, setCat] = useState(awardCategories[0].id);
  const [biz, setBiz] = useState(mine[0]?.id ?? "");
  return (
    <Screen edges={["bottom"]}>
      <Card style={{ backgroundColor: colors.brand[800], borderColor: colors.brand[800], gap: 6 }}>
        <T v="eyebrow" style={{ color: colors.brand[300] }}>{awardEdition.status}</T>
        <T v="h2" style={{ color: "#fff" }}>{awardEdition.name}</T>
        <T v="small" style={{ color: "#ffffffbb" }}>Independent jury · published criteria · audit trail for every decision.</T>
      </Card>
      <SectionHeader title="Timeline" />
      <Card style={{ gap: 10 }}>
        {awardEdition.timeline.map((t) => <Row key={t.label} gap={10}><View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: t.done ? colors.brand[600] : colors.ink[200] }} /><T v="body" style={{ flex: 1 }}>{t.label}</T><T v="small">{formatDate(t.date)}</T></Row>)}
      </Card>
      {s.awardApps.length > 0 && (
        <>
          <SectionHeader title="My nominations" />
          {s.awardApps.map((a) => <Card key={a.id}><Row style={{ justifyContent: "space-between" }}><View style={{ flex: 1 }}><T v="h3">{businesses.find((b) => b.id === a.businessId)?.name}</T><T v="small">{awardCategories.find((c) => c.id === a.categoryId)?.name}</T></View><Badge label={a.status} tone="amber" /></Row></Card>)}
        </>
      )}
      <SectionHeader title="Nominate" />
      {mine.length ? (
        <Card style={{ gap: 12 }}>
          <T v="small">Category</T>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{awardCategories.slice(0, 8).map((c) => <Chip key={c.id} label={c.name.replace("Best ", "")} active={cat === c.id} onPress={() => setCat(c.id)} />)}</View>
          <T v="small">Business</T>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>{mine.map((b) => <Chip key={b.id} label={b.name} active={biz === b.id} onPress={() => setBiz(b.id)} />)}</View>
          <Button title="Submit nomination" onPress={() => {
            if (s.awardApps.some((a) => a.businessId === biz && a.categoryId === cat)) return alert("Already nominated", "This business is already in that category.");
            alert("Declarations", "I confirm eligibility and will declare any conflict of interest.", [{ text: "Cancel" }, { text: "Confirm & submit", onPress: () => set(act.nominate(cat, biz)) }]);
          }} />
        </Card>
      ) : <Card><T v="body">Nominations are linked to a business profile. Log in as the Founder demo account to try it.</T></Card>}
      <SectionHeader title="All categories" />
      {awardCategories.map((c) => <Card key={c.id}><T v="h3">{c.name}</T><T v="small">{c.description}</T></Card>)}
    </Screen>
  );
}
