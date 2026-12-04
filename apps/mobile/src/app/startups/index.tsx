import { useState } from "react";
import { ScrollView } from "react-native";
import { businesses, categories, stageLabels, type Stage } from "@ysb/shared";
import { BusinessRow } from "../../components/cards";
import { Chip, Empty, Input, Screen, T } from "../../components/ui";

export default function StartupDirectory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [stage, setStage] = useState<Stage | "">("");
  const cats = categories.filter((c) => businesses.some((b) => b.category === c));
  const list = businesses.filter((b) => (!q || [b.name, b.tagline, b.description].join(" ").toLowerCase().includes(q.toLowerCase())) && (!cat || b.category === cat) && (!stage || b.stage === stage));
  return (
    <Screen edges={["bottom"]}>
      <Input value={q} onChangeText={setQ} placeholder="Search startups" accessibilityLabel="Search startups" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Chip label="All sectors" active={!cat} onPress={() => setCat("")} />
        {cats.map((c) => <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Chip label="Any stage" active={!stage} onPress={() => setStage("")} />
        {(Object.keys(stageLabels) as Stage[]).map((st) => <Chip key={st} label={stageLabels[st]} active={stage === st} onPress={() => setStage(st)} />)}
      </ScrollView>
      <T v="small">{list.length} ventures</T>
      {list.length ? list.map((b) => <BusinessRow key={b.id} b={b} />) : <Empty title="No ventures found" body="Try a different sector or stage." />}
    </Screen>
  );
}
