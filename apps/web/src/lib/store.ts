"use client";
/**
 * Demo state store. MOCK ONLY — persists to localStorage in this browser.
 * Each action is the integration point for a real API call (see docs/ARCHITECTURE.md).
 */
import { useSyncExternalStore } from "react";
import {
  personas, seedNotifications, businesses as seedBusinesses, slugify, DEMO_TODAY,
  type Business, type Founder, type Lang, type NotificationItem, type Role, type VerificationStatus, type Stage,
} from "@ysb/shared";

export type ConnState = "pending" | "accepted" | "rejected" | "cancelled";
export type MentorReq = { id: string; mentorId: string; fromName: string; fromId: string; topic: string; message: string; status: "Pending" | "Accepted" | "Declined" | "Scheduled" | "Completed" | "Withdrawn"; created: string; slot?: string };
export type EventReg = { status: "Registered" | "Waitlisted" | "Cancelled"; team?: string; at: string; attended?: boolean };
export type AwardApp = { id: string; categoryId: string; businessId: string; statement: string; status: "Draft" | "Submitted" | "Eligibility check" | "Under review"; submitted: string; coi: boolean };
export type ClubApp = { id: string; institution: string; type: string; districtId: string; clubName: string; organiser: string; advisor: string; motivation: string; status: "Submitted" | "Under review" | "Approved" | "Rejected" | "More information required"; created: string; minorsInvolved: boolean };
export type MarketApp = { id: string; venture: string; owner: string; product: string; status: "Applied" | "Approved" | "Rejected"; sales?: number };
export type Audit = { id: string; at: string; actor: string; action: string; target: string };
export type Idea = { id: string; title: string; problem: string; stage: "Idea" | "Validating" | "Building"; created: string };
export type ClubMember = { id: string; name: string; dept: string; year: string; status: "Active" | "Pending" | "Alumni"; role?: string };

export type DemoState = {
  v: number;
  lang: Lang;
  personaId: string | null;
  activeRole: Role | null;
  profileEdits: Record<string, Partial<Founder>>;
  createdBusinesses: Business[];
  businessEdits: Record<string, Partial<Business>>;
  connections: Record<string, ConnState>;
  incoming: { founderId: string; note: string; status: ConnState }[];
  follows: string[];
  eventRegs: Record<string, EventReg>;
  mentorship: MentorReq[];
  mentorAvailability: "open" | "limited" | "paused";
  savedOpps: string[];
  savedFounders: string[];
  oppApplied: Record<string, string>;
  awardApps: AwardApp[];
  clubApps: ClubApp[];
  clubJoin: Record<string, "Pending" | "Member">;
  members: ClubMember[];
  market: MarketApp[];
  ideas: Idea[];
  notifications: NotificationItem[];
  verification: Record<string, VerificationStatus>;
  userStatus: Record<string, "Active" | "Suspended">;
  contentStatus: Record<string, "Published" | "Draft" | "Unpublished">;
  audit: Audit[];
  recentSearches: string[];
  completedLessons: string[];
  privacy: { profile: "public" | "members" | "private"; contact: boolean; education: boolean; businesses: boolean; connections: "everyone" | "verified" | "none" };
  notifPrefs: Record<string, boolean>;
  reports: { id: string; title: string; period: string; status: "Draft" | "Submitted" | "Reviewed"; created: string }[];
};

const now = () => new Date().toISOString();
const uid = (p: string) => `${p}_${Math.random().toString(36).slice(2, 9)}`;

export const initialState: DemoState = {
  v: 3,
  lang: "en",
  personaId: null,
  activeRole: null,
  profileEdits: {},
  createdBusinesses: [],
  businessEdits: {},
  connections: { f6: "accepted", f5: "accepted", f11: "accepted", f9: "pending" },
  incoming: [
    { founderId: "f13", note: "Hi Nusrat — we're exploring campus pickup for fresh produce. Would love your advice.", status: "pending" },
    { founderId: "f8", note: "Fellow agritech founder from Rangpur. Keen to learn about your collection points.", status: "pending" },
  ],
  follows: ["f17", "f4"],
  eventRegs: { "webinar-pricing-unit-economics": { status: "Registered", at: "2026-11-20T10:00:00" }, "mymensingh-startup-expo-2026": { status: "Registered", at: "2026-10-01T10:00:00", attended: true } },
  mentorship: [
    { id: "mr1", mentorId: "m3", fromName: "Nusrat Jahan", fromId: "f1", topic: "Buyer contracts", message: "Looking for advice on structuring forward contracts with retail buyers.", status: "Scheduled", created: "2026-11-10", slot: "2026-11-28 · 6:00 PM" },
    { id: "mr2", mentorId: "m1", fromName: "Tasnim Ferdous", fromId: "f13", topic: "First 100 customers", message: "CampusKart has 300 sign-ups but few repeat buyers. How should we think about retention?", status: "Pending", created: "2026-11-22" },
    { id: "mr3", mentorId: "m1", fromName: "Mehedi Hasan Rony", fromId: "f8", topic: "Pricing", message: "How do I price a subscription for dairy farmers with seasonal income?", status: "Pending", created: "2026-11-23" },
    { id: "mr4", mentorId: "m1", fromName: "Fariha Tabassum", fromId: "f9", topic: "Sales hiring", message: "Hiring our first two field sales reps.", status: "Scheduled", created: "2026-11-12", slot: "2026-11-27 · 8:00 PM" },
    { id: "mr5", mentorId: "m1", fromName: "Rakibul Alam", fromId: "f12", topic: "Pricing", message: "Corporate lunch pricing review.", status: "Completed", created: "2026-10-20", slot: "2026-10-29 · 7:00 PM" },
  ],
  mentorAvailability: "open",
  savedOpps: ["green-delta-climate-grant"],
  savedFounders: [],
  oppApplied: { "padma-accelerator-cohort-5": "Application started" },
  awardApps: [],
  clubApps: [
    { id: "ca1", institution: "Shapla Model School & College", type: "School", districtId: "gazipur", clubName: "Shapla Young Entrepreneurs", organiser: "Class XI student council (guardian consent on file)", advisor: "Mrs. Nasima Akter", motivation: "Introduce entrepreneurship through a school market day.", status: "Under review", created: "2026-11-02", minorsInvolved: true },
    { id: "ca2", institution: "Jamuna Business School", type: "University", districtId: "tangail", clubName: "JBS Startup Society", organiser: "Shakil Ahmed", advisor: "Dr. Moinul Haque", motivation: "Bring startup programming to Tangail.", status: "Submitted", created: "2026-11-19", minorsInvolved: false },
  ],
  clubJoin: {},
  members: [
    { id: "cm1", name: "Sadia Afrin", dept: "BBA", year: "4th", status: "Active", role: "President" },
    { id: "cm2", name: "Tanvir Hasan", dept: "CSE", year: "3rd", status: "Active", role: "Vice President" },
    { id: "cm3", name: "Rifat Karim", dept: "EEE", year: "3rd", status: "Active", role: "General Secretary" },
    { id: "cm4", name: "Maliha Rahman", dept: "Pharmacy", year: "2nd", status: "Active", role: "Treasurer" },
    { id: "cm5", name: "Shahriar Alam", dept: "CSE", year: "2nd", status: "Active" },
    { id: "cm6", name: "Nowshin Tabassum", dept: "Architecture", year: "1st", status: "Pending" },
    { id: "cm7", name: "Arafat Hossain", dept: "BBA", year: "1st", status: "Pending" },
    { id: "cm8", name: "Fahmida Yasmin", dept: "English", year: "4th", status: "Active" },
    { id: "cm9", name: "Ridwan Chowdhury", dept: "Civil", year: "Graduated", status: "Alumni" },
  ],
  market: [
    { id: "mk1", venture: "Tote Theory", owner: "Fahmida Yasmin", product: "Hand-printed tote bags", status: "Approved", sales: 14200 },
    { id: "mk2", venture: "CodeBuddy", owner: "Shahriar Alam", product: "Python tutoring sessions", status: "Approved", sales: 9000 },
    { id: "mk3", venture: "Pitha Ghar", owner: "Maliha Rahman", product: "Winter pitha boxes", status: "Approved", sales: 18650 },
    { id: "mk4", venture: "Clay & Co", owner: "Nowshin Tabassum", product: "Terracotta planters", status: "Applied" },
    { id: "mk5", venture: "ByteFix", owner: "Arafat Hossain", product: "Phone repair stall", status: "Applied" },
  ],
  ideas: [{ id: "id1", title: "Hostel laundry pickup", problem: "Students in private hostels lose hours every week to laundry.", stage: "Validating", created: "2026-11-02" }],
  notifications: seedNotifications,
  verification: {},
  userStatus: {},
  contentStatus: {},
  audit: [
    { id: "a1", at: "2026-11-24T16:42:00", actor: "Rahim Uddin", action: "Verified business", target: "Jhinuk Recycle" },
    { id: "a2", at: "2026-11-24T11:05:00", actor: "Rahim Uddin", action: "Assigned jury", target: "Best Sustainable Business → Ms. Tahira Islam" },
    { id: "a3", at: "2026-11-23T09:30:00", actor: "System", action: "Opportunity auto-closed", target: "Youth Enterprise Loan info session" },
  ],
  recentSearches: ["agritech", "Sylhet"],
  completedLessons: ["idea-validation-in-7-days:1", "idea-validation-in-7-days:2"],
  privacy: { profile: "public", contact: false, education: true, businesses: true, connections: "verified" },
  notifPrefs: { connection: true, event: true, mentorship: true, award: true, opportunity: true, announcement: true, email: false },
  reports: [
    { id: "r1", title: "October activity report", period: "Oct 2026", status: "Reviewed", created: "2026-11-03" },
    { id: "r2", title: "November activity report", period: "Nov 2026", status: "Draft", created: "2026-11-24" },
  ],
};

const KEY = "ysb-demo-state";
let state: DemoState = initialState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState;
      if (parsed.v === initialState.v) state = { ...initialState, ...parsed };
    }
  } catch {
    /* storage unavailable — fall back to in-memory */
  }
}

function persist() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function setState(fn: (s: DemoState) => DemoState) {
  load();
  state = fn(state);
  persist();
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const getSnap = () => {
  load();
  return state;
};
const getServerSnap = () => initialState;

/** Subscribe to the whole demo state (stable reference); derive values in render. */
export function useDemo<T>(selector: (s: DemoState) => T): T {
  const s = useSyncExternalStore(subscribe, getSnap, getServerSnap);
  return selector(s);
}

/** True only after the client has read localStorage — use before auth redirects. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export const getState = () => {
  load();
  return state;
};

// ───────── helpers
export function currentPersona(s: DemoState) {
  return personas.find((p) => p.id === s.personaId) ?? null;
}

export function allBusinesses(s: DemoState): Business[] {
  return [...seedBusinesses, ...s.createdBusinesses].map((b) => ({
    ...b,
    ...s.businessEdits[b.id],
    verification: s.verification[b.id] ?? s.businessEdits[b.id]?.verification ?? b.verification,
  }));
}

const notify = (s: DemoState, n: Omit<NotificationItem, "id" | "time" | "read">): DemoState => ({
  ...s,
  notifications: [{ ...n, id: uid("nt"), time: now(), read: false }, ...s.notifications],
});

const audit = (s: DemoState, action: string, target: string): DemoState => ({
  ...s,
  audit: [{ id: uid("a"), at: now(), actor: currentPersona(s)?.name ?? "Demo user", action, target }, ...s.audit],
});

// ───────── actions (each one maps to a future API endpoint)
export const actions = {
  setLang: (lang: Lang) => setState((s) => ({ ...s, lang })),
  login: (personaId: string) =>
    setState((s) => {
      const p = personas.find((x) => x.id === personaId)!;
      return { ...s, personaId, activeRole: p.roles[0] };
    }),
  logout: () => setState((s) => ({ ...s, personaId: null, activeRole: null })),
  switchRole: (role: Role) => setState((s) => ({ ...s, activeRole: role })),
  resetDemo: () => setState((s) => ({ ...initialState, lang: s.lang })),

  editProfile: (founderId: string, patch: Partial<Founder>) =>
    setState((s) => ({ ...s, profileEdits: { ...s.profileEdits, [founderId]: { ...s.profileEdits[founderId], ...patch } } })),

  createBusiness: (input: { name: string; tagline: string; description: string; category: string; stage: Stage; districtId: string; founded: number; model: Business["model"]; website?: string; products: string[] }, founderId: string) => {
    const id = uid("b");
    setState((s) =>
      notify(
        {
          ...s,
          createdBusinesses: [
            ...s.createdBusinesses,
            { ...input, id, slug: slugify(input.name) + "-" + id.slice(-4), industry: input.category, founderIds: [founderId], team: [], targetMarket: "", achievements: [], verification: "pending", createdAt: DEMO_TODAY, ownerId: founderId },
          ],
        },
        { title: `${input.name} created`, body: "Submitted for business verification. A verified badge appears only after admin approval.", kind: "verification", href: "/dashboard/businesses" },
      ),
    );
    return id;
  },
  editBusiness: (id: string, patch: Partial<Business>) =>
    setState((s) => ({ ...s, businessEdits: { ...s.businessEdits, [id]: { ...s.businessEdits[id], ...patch } } })),
  addTeamMember: (businessId: string, member: { name: string; role: string }) =>
    setState((s) => {
      const b = allBusinesses(s).find((x) => x.id === businessId);
      if (!b) return s;
      return { ...s, businessEdits: { ...s.businessEdits, [businessId]: { ...s.businessEdits[businessId], team: [...b.team, member] } } };
    }),
  removeTeamMember: (businessId: string, name: string) =>
    setState((s) => {
      const b = allBusinesses(s).find((x) => x.id === businessId);
      if (!b) return s;
      return { ...s, businessEdits: { ...s.businessEdits, [businessId]: { ...s.businessEdits[businessId], team: b.team.filter((m) => m.name !== name) } } };
    }),

  connect: (founderId: string) => setState((s) => ({ ...s, connections: { ...s.connections, [founderId]: "pending" } })),
  cancelConnect: (founderId: string) => setState((s) => ({ ...s, connections: { ...s.connections, [founderId]: "cancelled" } })),
  removeConnection: (founderId: string) =>
    setState((s) => {
      const c = { ...s.connections };
      delete c[founderId];
      return { ...s, connections: c };
    }),
  respondIncoming: (founderId: string, accept: boolean) =>
    setState((s) => ({
      ...s,
      incoming: s.incoming.map((r) => (r.founderId === founderId ? { ...r, status: accept ? "accepted" : "rejected" } : r)),
      connections: accept ? { ...s.connections, [founderId]: "accepted" } : s.connections,
    })),
  toggleFollow: (founderId: string) =>
    setState((s) => ({ ...s, follows: s.follows.includes(founderId) ? s.follows.filter((x) => x !== founderId) : [...s.follows, founderId] })),

  registerEvent: (slug: string, title: string, full: boolean, team?: string) =>
    setState((s) =>
      notify(
        { ...s, eventRegs: { ...s.eventRegs, [slug]: { status: full ? "Waitlisted" : "Registered", at: now(), team } } },
        { title: full ? `Waitlisted: ${title}` : `Registered: ${title}`, body: full ? "You'll be notified if a seat opens." : "Demo registration saved. No email is sent in the prototype.", kind: "event", href: `/events/${slug}` },
      ),
    ),
  cancelEvent: (slug: string) => setState((s) => ({ ...s, eventRegs: { ...s.eventRegs, [slug]: { ...s.eventRegs[slug], status: "Cancelled" } } })),
  markAttendance: (slug: string) => setState((s) => ({ ...s, eventRegs: { ...s.eventRegs, [slug]: { ...s.eventRegs[slug], attended: true } } })),

  requestMentorship: (mentorId: string, mentorName: string, topic: string, message: string) =>
    setState((s) => {
      const p = currentPersona(s);
      return notify(
        { ...s, mentorship: [{ id: uid("mr"), mentorId, fromName: p?.name ?? "Demo user", fromId: p?.founderId ?? "guest", topic, message, status: "Pending", created: DEMO_TODAY }, ...s.mentorship] },
        { title: `Request sent to ${mentorName}`, body: "Mentors choose whether to accept based on availability.", kind: "mentorship", href: "/dashboard/mentorship" },
      );
    }),
  setMentorship: (id: string, status: MentorReq["status"], slot?: string) =>
    setState((s) => ({ ...s, mentorship: s.mentorship.map((m) => (m.id === id ? { ...m, status, slot: slot ?? m.slot } : m)) })),
  setAvailability: (a: DemoState["mentorAvailability"]) => setState((s) => ({ ...s, mentorAvailability: a })),

  toggleSaveOpp: (slug: string) =>
    setState((s) => ({ ...s, savedOpps: s.savedOpps.includes(slug) ? s.savedOpps.filter((x) => x !== slug) : [...s.savedOpps, slug] })),
  markOppApplied: (slug: string, status: string) => setState((s) => ({ ...s, oppApplied: { ...s.oppApplied, [slug]: status } })),

  submitAward: (app: Omit<AwardApp, "id" | "status" | "submitted">) =>
    setState((s) =>
      notify(
        { ...s, awardApps: [...s.awardApps, { ...app, id: uid("aw"), status: "Submitted", submitted: DEMO_TODAY }] },
        { title: "Award nomination submitted", body: "Next step: eligibility check by the awards secretariat.", kind: "award", href: "/dashboard/awards" },
      ),
    ),
  withdrawAward: (id: string) => setState((s) => ({ ...s, awardApps: s.awardApps.filter((a) => a.id !== id) })),

  submitClubApp: (app: Omit<ClubApp, "id" | "status" | "created">) =>
    setState((s) => ({ ...s, clubApps: [{ ...app, id: uid("ca"), status: "Submitted", created: DEMO_TODAY }, ...s.clubApps] })),
  setClubApp: (id: string, status: ClubApp["status"]) =>
    setState((s) => {
      const app = s.clubApps.find((a) => a.id === id);
      return audit({ ...s, clubApps: s.clubApps.map((a) => (a.id === id ? { ...a, status } : a)) }, `Campus application → ${status}`, app?.institution ?? id);
    }),
  joinClub: (clubId: string) => setState((s) => ({ ...s, clubJoin: { ...s.clubJoin, [clubId]: "Pending" } })),
  setMember: (id: string, status: ClubMember["status"]) => setState((s) => ({ ...s, members: s.members.map((m) => (m.id === id ? { ...m, status } : m)) })),
  removeMember: (id: string) => setState((s) => ({ ...s, members: s.members.filter((m) => m.id !== id) })),
  addMember: (m: Omit<ClubMember, "id">) => setState((s) => ({ ...s, members: [...s.members, { ...m, id: uid("cm") }] })),
  setMarket: (id: string, patch: Partial<MarketApp>) => setState((s) => ({ ...s, market: s.market.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
  applyMarket: (m: Omit<MarketApp, "id" | "status">) => setState((s) => ({ ...s, market: [...s.market, { ...m, id: uid("mk"), status: "Applied" }] })),
  addReport: (title: string, period: string) => setState((s) => ({ ...s, reports: [{ id: uid("r"), title, period, status: "Draft", created: DEMO_TODAY }, ...s.reports] })),
  submitReport: (id: string) => setState((s) => ({ ...s, reports: s.reports.map((r) => (r.id === id ? { ...r, status: "Submitted" } : r)) })),

  addIdea: (i: Omit<Idea, "id" | "created">) => setState((s) => ({ ...s, ideas: [{ ...i, id: uid("id"), created: DEMO_TODAY }, ...s.ideas] })),
  removeIdea: (id: string) => setState((s) => ({ ...s, ideas: s.ideas.filter((x) => x.id !== id) })),
  toggleLesson: (key: string) =>
    setState((s) => ({ ...s, completedLessons: s.completedLessons.includes(key) ? s.completedLessons.filter((x) => x !== key) : [...s.completedLessons, key] })),

  markRead: (id: string) => setState((s) => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
  markAllRead: () => setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
  setPrivacy: (patch: Partial<DemoState["privacy"]>) => setState((s) => ({ ...s, privacy: { ...s.privacy, ...patch } })),
  setNotifPref: (k: string, v: boolean) => setState((s) => ({ ...s, notifPrefs: { ...s.notifPrefs, [k]: v } })),

  // admin
  setVerification: (id: string, label: string, status: VerificationStatus) =>
    setState((s) => audit({ ...s, verification: { ...s.verification, [id]: status } }, `Verification → ${status.replace("_", " ")}`, label)),
  setUserStatus: (id: string, label: string, status: "Active" | "Suspended") =>
    setState((s) => audit({ ...s, userStatus: { ...s.userStatus, [id]: status } }, status === "Suspended" ? "Suspended user" : "Reactivated user", label)),
  setContentStatus: (id: string, label: string, status: "Published" | "Draft" | "Unpublished") =>
    setState((s) => audit({ ...s, contentStatus: { ...s.contentStatus, [id]: status } }, `Content → ${status}`, label)),
  logAudit: (action: string, target: string) => setState((s) => audit(s, action, target)),

  pushSearch: (q: string) =>
    setState((s) => ({ ...s, recentSearches: [q, ...s.recentSearches.filter((x) => x !== q)].slice(0, 6) })),
  clearSearches: () => setState((s) => ({ ...s, recentSearches: [] })),
};

// ───────── toast (ephemeral)
export type Toast = { id: string; title: string; body?: string; tone?: "success" | "info" | "error" };
let toasts: Toast[] = [];
const toastListeners = new Set<() => void>();
export function toast(title: string, body?: string, tone: Toast["tone"] = "success") {
  const t = { id: uid("t"), title, body, tone };
  toasts = [...toasts, t];
  toastListeners.forEach((l) => l());
  setTimeout(() => {
    toasts = toasts.filter((x) => x.id !== t.id);
    toastListeners.forEach((l) => l());
  }, 3800);
}
export function useToasts() {
  return useSyncExternalStore(
    (l) => {
      toastListeners.add(l);
      return () => toastListeners.delete(l);
    },
    () => toasts,
    () => [] as Toast[],
  );
}
