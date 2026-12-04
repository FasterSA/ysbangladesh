import { useRef, useState } from "react";
import { FlatList, Pressable, useWindowDimensions, View } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Users, School, Trophy } from "lucide-react-native";
import { colors } from "@ysb/shared";
import { act, useDemo } from "../lib/store";
import { Button, Cover, T } from "../components/ui";

const slides = [
  { icon: Users, title: "Meet founders across all 64 districts", body: "A verified national directory of young founders and their ventures. Connect, follow and find co-founders." },
  { icon: School, title: "Bring entrepreneurship to your campus", body: "Join or start a campus club, sell at the monthly Startup Market and learn by doing." },
  { icon: Trophy, title: "Grow with mentors, events and awards", body: "Request mentorship, register for summits and nominate your venture for the national awards." },
];
export default function Onboarding() {
  const win = useWindowDimensions();
  const [measured, setMeasured] = useState(0);
  const width = measured || win.width; // container width, so slides fit any frame (tablet, web)
  const { set } = useDemo();
  const [i, setI] = useState(0);
  const list = useRef<FlatList>(null);
  const done = () => {
    set(act.finishOnboarding());
    router.replace("/auth");
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", padding: 16 }}>
        <Pressable onPress={done} hitSlop={10}><T v="small" style={{ color: colors.ink[700] }}>Skip</T></Pressable>
      </View>
      <View style={{ flex: 1 }} onLayout={(e: LayoutChangeEvent) => setMeasured(e.nativeEvent.layout.width)}>
      <FlatList
        ref={list}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setI(Math.round(e.nativeEvent.contentOffset.x / width))}
        keyExtractor={(x) => x.title}
        renderItem={({ item, index }) => (
          <View style={{ width, paddingHorizontal: 24, gap: 24 }}>
            <View style={{ borderRadius: 24, overflow: "hidden" }}>
              <Cover seed={item.title} dark={index === 1} height={280} />
              <View style={{ position: "absolute", inset: 0, alignItems: "center", justifyContent: "center" }}>
                <View style={{ width: 84, height: 84, borderRadius: 24, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" }}>
                  <item.icon size={36} color={colors.brand[700]} />
                </View>
              </View>
            </View>
            <T v="display">{item.title}</T>
            <T v="body" style={{ fontSize: 17, lineHeight: 26 }}>{item.body}</T>
          </View>
        )}
      />
      </View>
      <View style={{ padding: 24, gap: 20 }}>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {slides.map((_, k) => <View key={k} style={{ height: 4, flex: k === i ? 2 : 1, borderRadius: 2, backgroundColor: k === i ? colors.brand[600] : colors.ink[200] }} />)}
        </View>
        <Button title={i === slides.length - 1 ? "Get started" : "Next"} onPress={() => (i === slides.length - 1 ? done() : (list.current?.scrollToIndex({ index: i + 1 }), setI(i + 1)))} />
      </View>
    </SafeAreaView>
  );
}
