import { alert } from "../../lib/dialog";
import { View } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { MapPin, GraduationCap, Bell, BellOff, Flag, ShieldCheck } from "lucide-react-native";
import { colors, founders, findBusiness, placeLabel, type Business } from "@ysb/shared";
import { act, useDemo } from "../../lib/store";
import { BusinessRow, ConnectButton } from "../../components/cards";
import { Avatar, Badge, Button, Card, Cover, Row, Screen, SectionHeader, T, Verified } from "../../components/ui";

export default function FounderProfile() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { s, set } = useDemo();
  const f = founders.find((x) => x.slug === slug);
  if (!f) return <Screen><T v="h2">Founder not found</T></Screen>;
  const biz = f.businessIds.map(findBusiness).filter(Boolean) as Business[];
  const following = s.follows.includes(f.id);
  return (
    <Screen padded={false} edges={["bottom"]}>
      <Stack.Screen options={{ title: f.name }} />
      <Cover seed={f.slug + "cover"} dark height={110} />
      <View style={{ paddingHorizontal: 20, marginTop: -40, gap: 16, paddingBottom: 40 }}>
        <Card style={{ gap: 6 }}>
          <View style={{ marginTop: -44, borderRadius: 40, borderWidth: 4, borderColor: "#fff", alignSelf: "flex-start" }}><Avatar name={f.name} size={76} /></View>
          <Row gap={6}><T v="h1">{f.name}</T><Verified status={f.verification} /></Row>
          <T v="body">{f.headline}</T>
          <Row gap={4}><MapPin size={14} color={colors.ink[500]} /><T v="small">{placeLabel(f.districtId)} · {f.founderType}</T></Row>
          <Row gap={8} style={{ marginTop: 10, flexWrap: "wrap" }}>
            <ConnectButton f={f} />
            <Button small variant="outline" title={following ? "Following" : "Follow"} icon={following ? <BellOff size={15} color={colors.ink[700]} /> : <Bell size={15} color={colors.ink[700]} />} onPress={() => set(act.follow(f.id))} />
          </Row>
        </Card>
        <Card style={{ gap: 12 }}>
          <T v="h3">About</T>
          <T v="body">{f.bio}</T>
          <Row gap={8}><GraduationCap size={18} color={colors.ink[400]} /><View><T v="body" style={{ color: colors.ink[900] }}>{f.education}</T><T v="small">{f.institution}</T></View></Row>
          <Row gap={6} style={{ flexWrap: "wrap" }}>{f.skills.map((x) => <Badge key={x} label={x} tone="outline" />)}</Row>
        </Card>
        <SectionHeader title={`Ventures (${biz.length})`} />
        {biz.map((b) => <BusinessRow key={b.id} b={b} />)}
        <Card style={{ backgroundColor: colors.ink[50] }}>
          <Row gap={8} style={{ alignItems: "flex-start" }}><ShieldCheck size={18} color={colors.ink[500]} /><T v="small" style={{ flex: 1 }}>Email and phone are private by default. Contact details are shared only after a connection is accepted.</T></Row>
        </Card>
        <Button variant="ghost" title="Report profile" icon={<Flag size={16} color={colors.ink[500]} />} onPress={() => alert("Report submitted", "Moderators review reports within 48 hours (demo).")} />
      </View>
    </Screen>
  );
}
