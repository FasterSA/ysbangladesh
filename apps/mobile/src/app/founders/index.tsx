import { useState } from "react";
import { ScrollView, View } from "react-native";
import { founders, divisions, districtById } from "@ysb/shared";
import { FounderRow } from "../../components/cards";
import { Chip, Empty, Input, Screen, T } from "../../components/ui";

export default function FounderDirectory() {
  const [q, setQ] = useState("");
  const [div, setDiv] = useState("");
  const [type, setType] = useState("");
  const list = founders.filter((f) => (!q || [f.name, f.headline, ...f.skills].join(" ").toLowerCase().includes(q.toLowerCase())) && (!div || districtById(f.districtId)?.divisionId === div) && (!type || f.founderType === type));
  return (
    <Screen edges={["bottom"]}>
      <Input value={q} onChangeText={setQ} placeholder="Search founders, ventures, skills" accessibilityLabel="Search founders" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Chip label="All divisions" active={!div} onPress={() => setDiv("")} />
        {divisions.map((d) => <Chip key={d.id} label={d.name} active={div === d.id} onPress={() => setDiv(d.id)} />)}
      </ScrollView>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {["", "Women founder", "Student founder", "Rural entrepreneur", "Social entrepreneur"].map((t) => <Chip key={t || "all"} label={t || "All types"} active={type === t} onPress={() => setType(t)} />)}
      </ScrollView>
      <T v="small">{list.length} founders</T>
      {list.length ? list.map((f) => <FounderRow key={f.id} f={f} />) : <Empty title="No founders found" body="Try another division or search term." />}
      <View />
    </Screen>
  );
}
