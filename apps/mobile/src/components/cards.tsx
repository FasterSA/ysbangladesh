import { alert } from "../lib/dialog";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { MapPin, UserPlus, Hourglass, UserCheck, Bookmark, BookmarkCheck } from "lucide-react-native";
import { colors, dateParts, daysUntil, findBusiness, formatBDT, formatDate, placeLabel, stageLabels, type Business, type Founder, type Opportunity, type YsbEvent } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Avatar, Badge, Button, Card, Logo, Row, T, Verified, font } from "./ui";

export function ConnectButton({ f }: { f: Founder }) {
  const { s, set, persona } = useDemo();
  if (persona?.founderId === f.id) return <Badge label="You" tone="green" />;
  const st = s.connections[f.id];
  return (
    <Button
      small
      variant={st === "accepted" ? "secondary" : st === "pending" ? "outline" : "primary"}
      title={st === "accepted" ? "Connected" : st === "pending" ? "Pending" : "Connect"}
      icon={st === "accepted" ? <UserCheck size={15} color={colors.brand[800]} /> : st === "pending" ? <Hourglass size={15} color={colors.ink[700]} /> : <UserPlus size={15} color="#fff" />}
      onPress={() => {
        if (!persona) return router.push("/auth");
        if (st === "pending") set(act.cancel(f.id));
        else if (!st) {
          set(act.connect(f.id));
          alert("Request sent", `${f.name} will see your request.`);
        }
      }}
    />
  );
}

export function FounderRow({ f }: { f: Founder }) {
  const b = findBusiness(f.businessIds[0]);
  return (
    <Card onPress={() => router.push(`/founders/${f.slug}`)}>
      <Row gap={12} style={{ alignItems: "flex-start" }}>
        <Avatar name={f.name} size={46} />
        <View style={{ flex: 1, gap: 2 }}>
          <Row gap={4}>
            <T v="h3">{f.name}</T>
            <Verified status={f.verification} />
          </Row>
          <T v="small" numberOfLines={1}>{f.headline}</T>
          <Row gap={6} style={{ marginTop: 8, flexWrap: "wrap" }}>
            {b && <Badge label={b.category} tone="green" />}
            <Badge label={f.founderType} tone="outline" />
          </Row>
        </View>
      </Row>
      <Row style={{ justifyContent: "space-between", marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.ink[100] }}>
        <Row gap={4}>
          <MapPin size={13} color={colors.ink[500]} />
          <T v="small">{placeLabel(f.districtId)}</T>
        </Row>
        <ConnectButton f={f} />
      </Row>
    </Card>
  );
}

export function BusinessRow({ b }: { b: Business }) {
  return (
    <Card onPress={() => router.push(`/startups/${b.slug}`)}>
      <Row gap={12}>
        <Logo name={b.name} size={46} />
        <View style={{ flex: 1 }}>
          <Row gap={4}>
            <T v="h3">{b.name}</T>
            <Verified status={b.verification} />
          </Row>
          <T v="small" numberOfLines={1}>{b.tagline}</T>
        </View>
      </Row>
      <Row gap={6} style={{ marginTop: 10, flexWrap: "wrap" }}>
        <Badge label={b.category} tone="green" />
        <Badge label={stageLabels[b.stage]} tone="outline" />
        <Badge label={placeLabel(b.districtId).split(",")[0]} />
      </Row>
    </Card>
  );
}

export function EventRow({ e }: { e: YsbEvent }) {
  const { s } = useDemo();
  const { day, month } = dateParts(e.date);
  const reg = s.eventRegs[e.slug];
  const past = daysUntil(e.date) < 0;
  return (
    <Card onPress={() => router.push(`/events/${e.slug}`)} style={{ flexDirection: "row", padding: 0, overflow: "hidden" }}>
      <View style={{ width: 64, alignItems: "center", justifyContent: "center", backgroundColor: colors.ink[50], borderRightWidth: 1, borderRightColor: colors.ink[100] }}>
        <T v="caption" style={{ color: colors.signal, fontFamily: font.semibold }}>{month}</T>
        <T v="h2">{day}</T>
      </View>
      <View style={{ flex: 1, padding: 14, gap: 4 }}>
        <T v="caption">{e.type.toUpperCase()}</T>
        <T v="h3" numberOfLines={2}>{e.title}</T>
        <T v="small">{e.mode === "Online" ? "Online" : placeLabel(e.districtId)} · {e.feeBDT ? formatBDT(e.feeBDT) : "Free"}</T>
        <View style={{ marginTop: 4 }}>{reg ? <Badge label={reg} tone="green" /> : past ? <Badge label="Past event" /> : <Badge label={`${e.capacity - e.registered} seats left`} tone="outline" />}</View>
      </View>
    </Card>
  );
}

export function OpportunityRow({ o }: { o: Opportunity }) {
  const { s, set } = useDemo();
  const saved = s.savedOpps.includes(o.slug);
  const d = daysUntil(o.deadline);
  return (
    <Card>
      <Row style={{ justifyContent: "space-between" }}>
        <Badge label={o.type} tone={o.type === "Grant" || o.type === "Competition" ? "green" : "outline"} />
        <Pressable onPress={() => set(act.saveOpp(o.slug))} hitSlop={10} accessibilityLabel={saved ? "Unsave" : "Save"}>
          {saved ? <BookmarkCheck size={20} color={colors.brand[700]} /> : <Bookmark size={20} color={colors.ink[400]} />}
        </Pressable>
      </Row>
      <T v="h3" style={{ marginTop: 10 }}>{o.title}</T>
      <T v="small">{o.org}</T>
      <Row style={{ justifyContent: "space-between", marginTop: 12 }}>
        <T v="small">{o.status === "Closed" ? "Closed" : `Due ${formatDate(o.deadline)}`}</T>
        {o.status !== "Closed" && d <= 21 ? <Badge label={`${d} days left`} tone="amber" /> : o.amountBDT ? <T v="small" style={{ color: colors.ink[900], fontFamily: font.semibold }}>{formatBDT(o.amountBDT)}</T> : null}
      </Row>
    </Card>
  );
}
