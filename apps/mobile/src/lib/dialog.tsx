/**
 * Cross-platform dialog. React Native's Alert.alert is a no-op on web, so every
 * confirmation in the app goes through this branded modal instead (iOS, Android and web).
 * API mirrors Alert.alert: alert(title, message?, buttons?)
 */
import { useSyncExternalStore } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { colors } from "@ysb/shared";

export type DialogButton = { text: string; style?: "default" | "cancel" | "destructive"; onPress?: () => void };
type Dialog = { title: string; message?: string; buttons: DialogButton[] } | null;

let current: Dialog = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function alert(title: string, message?: string, buttons?: DialogButton[]) {
  current = { title, message, buttons: buttons?.length ? buttons : [{ text: "OK" }] };
  emit();
}

function close() {
  current = null;
  emit();
}

export function DialogHost() {
  const d = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => current,
  );
  return (
    <Modal visible={!!d} transparent animationType="fade" onRequestClose={close}>
      <Pressable onPress={close} style={{ flex: 1, backgroundColor: "rgba(16,24,40,0.45)", alignItems: "center", justifyContent: "center", padding: 28 }}>
        <Pressable onPress={() => {}} accessibilityRole="alert" style={{ width: "100%", maxWidth: 360, backgroundColor: "#fff", borderRadius: 18, padding: 20, gap: 8 }}>
          <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 17, color: colors.ink[900] }}>{d?.title}</Text>
          {!!d?.message && <Text style={{ fontFamily: "Inter_400Regular", fontSize: 14, lineHeight: 20, color: colors.ink[700] }}>{d.message}</Text>}
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            {d?.buttons.map((b) => {
              const primary = b.style !== "cancel" && (d.buttons.length === 1 || b === d.buttons[d.buttons.length - 1]);
              const bg = b.style === "destructive" ? colors.error : primary ? colors.brand[600] : colors.ink[100];
              const fg = b.style === "destructive" || primary ? "#fff" : colors.ink[900];
              return (
                <Pressable
                  key={b.text}
                  accessibilityRole="button"
                  onPress={() => {
                    close();
                    b.onPress?.();
                  }}
                  style={({ pressed }) => ({ backgroundColor: bg, opacity: pressed ? 0.85 : 1, borderRadius: 10, paddingHorizontal: 16, height: 40, justifyContent: "center" })}
                >
                  <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 14, color: fg }}>{b.text}</Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
