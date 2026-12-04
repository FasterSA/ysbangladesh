/**
 * Mobile demo store — MOCK ONLY. Persists to AsyncStorage on this device.
 * Mirrors the web store's actions; each is an integration point for the shared YSB API.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { personas, seedNotifications, type NotificationItem, type Persona, type Role } from "@ysb/shared";

type Conn = "pending" | "accepted";
export type MobileState = {
  onboarded: boolean;
  personaId: string | null;
  role: Role | null;
  lang: "en" | "bn";
  connections: Record<string, Conn>;
  incoming: string[];
  follows: string[];
  eventRegs: Record<string, "Registered" | "Waitlisted">;
  savedOpps: string[];
  mentorship: { id: string; mentorId: string; topic: string; status: "Pending" | "Scheduled" }[];
  awardApps: { id: string; categoryId: string; businessId: string; status: "Submitted" }[];
  notifications: NotificationItem[];
  pushEnabled: boolean;
};

const initial: MobileState = {
  onboarded: false,
  personaId: null,
  role: null,
  lang: "en",
  connections: { f6: "accepted", f5: "accepted", f11: "accepted", f9: "pending" },
  incoming: ["f13", "f8"],
  follows: ["f17"],
  eventRegs: { "webinar-pricing-unit-economics": "Registered" },
  savedOpps: ["green-delta-climate-grant"],
  mentorship: [{ id: "mr1", mentorId: "m3", topic: "Buyer contracts", status: "Scheduled" }],
  awardApps: [],
  notifications: seedNotifications,
  pushEnabled: false,
};

const KEY = "ysb-mobile-demo";
type Ctx = { s: MobileState; ready: boolean; persona: Persona | null; set: (fn: (s: MobileState) => MobileState) => void; reset: () => void };
const C = createContext<Ctx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<MobileState>(initial);
  const [ready, setReady] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setS({ ...initial, ...JSON.parse(raw) }))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {});
  }, [s, ready]);
  const set = useCallback((fn: (s: MobileState) => MobileState) => setS(fn), []);
  const reset = useCallback(() => setS({ ...initial, onboarded: true }), []);
  const value = useMemo(() => ({ s, ready, persona: personas.find((p) => p.id === s.personaId) ?? null, set, reset }), [s, ready, set, reset]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useDemo() {
  const c = useContext(C);
  if (!c) throw new Error("useDemo outside DemoProvider");
  return c;
}

const uid = () => Math.random().toString(36).slice(2, 9);
const note = (s: MobileState, title: string, body: string, kind: NotificationItem["kind"]): MobileState => ({
  ...s,
  notifications: [{ id: uid(), title, body, kind, time: new Date().toISOString(), read: false }, ...s.notifications],
});

/** Pure state transitions — same names as the web store. */
export const act = {
  login: (id: string) => (s: MobileState): MobileState => ({ ...s, personaId: id, role: personas.find((p) => p.id === id)!.roles[0] }),
  logout: () => (s: MobileState): MobileState => ({ ...s, personaId: null, role: null }),
  switchRole: (r: Role) => (s: MobileState): MobileState => ({ ...s, role: r }),
  finishOnboarding: () => (s: MobileState): MobileState => ({ ...s, onboarded: true }),
  connect: (fid: string) => (s: MobileState): MobileState => ({ ...s, connections: { ...s.connections, [fid]: "pending" } }),
  cancel: (fid: string) => (s: MobileState): MobileState => {
    const c = { ...s.connections };
    delete c[fid];
    return { ...s, connections: c };
  },
  respond: (fid: string, accept: boolean) => (s: MobileState): MobileState => ({ ...s, incoming: s.incoming.filter((x) => x !== fid), connections: accept ? { ...s.connections, [fid]: "accepted" } : s.connections }),
  follow: (fid: string) => (s: MobileState): MobileState => ({ ...s, follows: s.follows.includes(fid) ? s.follows.filter((x) => x !== fid) : [...s.follows, fid] }),
  register: (slug: string, title: string, full: boolean) => (s: MobileState): MobileState =>
    note({ ...s, eventRegs: { ...s.eventRegs, [slug]: full ? "Waitlisted" : "Registered" } }, full ? `Waitlisted: ${title}` : `Registered: ${title}`, "Saved on this device (demo).", "event"),
  unregister: (slug: string) => (s: MobileState): MobileState => {
    const r = { ...s.eventRegs };
    delete r[slug];
    return { ...s, eventRegs: r };
  },
  saveOpp: (slug: string) => (s: MobileState): MobileState => ({ ...s, savedOpps: s.savedOpps.includes(slug) ? s.savedOpps.filter((x) => x !== slug) : [...s.savedOpps, slug] }),
  requestMentor: (mentorId: string, topic: string, name: string) => (s: MobileState): MobileState =>
    note({ ...s, mentorship: [{ id: uid(), mentorId, topic, status: "Pending" }, ...s.mentorship] }, `Request sent to ${name}`, "Mentors accept based on availability.", "mentorship"),
  nominate: (categoryId: string, businessId: string) => (s: MobileState): MobileState =>
    note({ ...s, awardApps: [...s.awardApps, { id: uid(), categoryId, businessId, status: "Submitted" }] }, "Nomination submitted", "Next: eligibility check.", "award"),
  readAll: () => (s: MobileState): MobileState => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) }),
  read: (id: string) => (s: MobileState): MobileState => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) }),
  setLang: (lang: "en" | "bn") => (s: MobileState): MobileState => ({ ...s, lang }),
  setPush: (v: boolean) => (s: MobileState): MobileState => ({ ...s, pushEnabled: v }),
};
