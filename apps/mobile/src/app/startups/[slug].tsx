import { View } from "react-native";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { MapPin, CalendarDays, Target } from "lucide-react-native";
import { colors, businesses, findFounder, placeLabel, stageLabels, type Founder } from "@ysb/shared";
import { Avatar, Badge, Card, Cover, Logo, Row, Screen, T, Verified } from "../../components/ui";

export default function BusinessProfile() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const b = businesses.find((x) => x.slug === slug);
  if (!b) return <Screen><T v="h2">Business not found</T></Screen>;
  const fs = b.founderIds.map(findFounder).filter(Boolean) as Founder[];
  return (
    <Screen padded={false} edges={["bottom"]}>
      <Stack.Screen options={{ title: b.name }} />
      <Cover seed={b.slug} height={110} />
      <View style={{ paddingHorizontal: 20, marginTop: -36, gap: 16, paddingBottom: 40 }}>
        <Card style={{ gap: 8 }}>
          <View style={{ marginTop: -40, borderRadius: 14, borderWidth: 4, borderColor: "#fff", alignSelf: "flex-start" }}><Logo name={b.name} size={64} /></View>
          <Row gap={6}><T v="h1">{b.name}</T><Verified status={b.verification} /></Row>
          <T v="body">{b.tagline}</T>
          <Row gap={6} style={{ flexWrap: "wrap" }}><Badge label={b.category} tone="green" /><Badge label={stageLabels[b.stage]} tone="outline" /><Badge label={b.model} tone="outline" /></Row>
          <View style={{ gap: 6, marginTop: 8 }}>
            <Row gap={6}><MapPin size={14} color={colors.ink[500]} /><T v="small">{placeLabel(b.districtId)}</T></Row>
            <Row gap={6}><CalendarDays size={14} color={colors.ink[500]} /><T v="small">Founded {b.founded}</T></Row>
            <Row gap={6}><Target size={14} color={colors.ink[500]} /><T v="small">{b.targetMarket}</T></Row>
          </View>
        </Card>
        <Card style={{ gap: 10 }}><T v="h3">About</T><T v="body">{b.description}</T><Row gap={6} style={{ flexWrap: "wrap" }}>{b.products.map((p) => <Badge key={p} label={p} tone="outline" />)}</Row></Card>
        <Card style={{ gap: 12 }}>
          <T v="h3">Founders & team</T>
          {fs.map((f) => <Row key={f.id} gap={10}><Avatar name={f.name} size={36} /><View style={{ flex: 1 }}><T v="body" style={{ color: colors.ink[900] }} >{f.name}</T><T v="small">Founder</T></View><T v="small" style={{ color: colors.brand[700] }} >{""}</T></Row>)}
          {b.team.map((t) => <Row key={t.name} gap={10}><Avatar name={t.name} size={36} /><View><T v="body" style={{ color: colors.ink[900] }}>{t.name}</T><T v="small">{t.role}</T></View></Row>)}
        </Card>
        {fs[0] && <Card onPress={() => router.push(`/founders/${fs[0].slug}`)}><T v="body" style={{ color: colors.brand[700] }}>View {fs[0].name}'s profile →</T></Card>}
      </View>
    </Screen>
  );
}
