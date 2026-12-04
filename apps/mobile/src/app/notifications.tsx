import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { colors, formatDate } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Button, Card, Empty, Row, Screen, T } from "../components/ui";

export default function Notifications() {
  const { s, set } = useDemo();
  return (
    <Screen edges={["bottom"]}>
      <Button variant="outline" small title="Mark all as read" onPress={() => set(act.readAll())} style={{ alignSelf: "flex-end" }} />
      {s.notifications.length ? (
        <Card style={{ padding: 0 }}>
          {s.notifications.map((n, i) => (
            <Pressable key={n.id} onPress={() => { set(act.read(n.id)); if (n.href?.startsWith("/founders") || n.href?.startsWith("/events")) router.push(n.href as never); }} style={{ padding: 16, borderTopWidth: i ? 1 : 0, borderTopColor: colors.ink[100], backgroundColor: n.read ? "#fff" : colors.brand[50] }}>
              <Row gap={10} style={{ alignItems: "flex-start" }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, marginTop: 6, backgroundColor: n.read ? colors.ink[200] : colors.signal }} />
                <View style={{ flex: 1, gap: 2 }}><T v="h3">{n.title}</T><T v="small">{n.body}</T><T v="caption">{formatDate(n.time)}</T></View>
              </Row>
            </Pressable>
          ))}
        </Card>
      ) : <Empty title="All caught up" body="New activity appears here." />}
    </Screen>
  );
}
