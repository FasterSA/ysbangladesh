"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Users, ShieldCheck, Building2, School, CalendarDays, Trophy, HeartHandshake, Flag, Download, Search, Check, X, MessageSquareWarning, FileText, Lock, Eye, Plus, Gavel, Activity, AlertTriangle,
} from "lucide-react";
import {
  founders, mentors, institutions, clubs, events, stories, learning, news, nominations, jury, awardCategories, divisions, districts, opportunities, personas, roleLabels, verificationLabels, findBusiness, findFounder, formatDate, placeLabel, districtById,
  type VerificationStatus,
} from "@ysb/shared";
import { actions, allBusinesses, toast, useDemo } from "@/lib/store";
import { cn } from "@/lib/cn";
import { Alert, Avatar, Badge, Button, Card, CardHeader, ConfirmDialog, EmptyState, Field, Input, Logo, Modal, Select, Stat, Switch, Table, Tabs, Td, Textarea } from "../ui/primitives";
import { BarChart, HBarList, LineChart, StackBar } from "../ui/charts";
import { VerificationBadge } from "../ui/domain";
import { PageHeader } from "./shell";

const DemoNote = () => <Badge tone="amber">Demo figures — production values come from database aggregates</Badge>;

function downloadCSV(name: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = name;
  a.click();
  toast("CSV exported", name);
}

// ───────── Overview
export function AdminOverview() {
  const s = useDemo((s) => s);
  const biz = allBusinesses(s);
  const pendingV = [...founders.filter((f) => ["pending", "under_review"].includes(s.verification[f.id] ?? f.verification)), ...biz.filter((b) => ["pending", "under_review"].includes(b.verification))].length;
  const growth = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((m, i) => ({ label: m, value: [11200, 12650, 13900, 15340, 16880, 18420][i] }));
  const byDiv = divisions.map((d, i) => ({ label: d.name, value: [6420, 2980, 2210, 1940, 980, 1360, 1530, 1000][i] }));
  return (
    <>
      <PageHeader eyebrow="National Admin" title="Platform overview" description="Health of the YSB ecosystem across 8 divisions." actions={<><Button href="/admin/verification"><ShieldCheck className="size-4" /> Verification queue ({pendingV})</Button><Button href="/admin/reports" variant="outline">Reports</Button></>} />
      <div className="mb-4 flex justify-end"><DemoNote /></div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <Stat label="Total members" value="18,420" delta="+9.1%" hint="vs October" icon={Users} />
        <Stat label="Verified founders" value={founders.filter((f) => (s.verification[f.id] ?? f.verification) === "verified").length} hint={`of ${founders.length} profiles (live demo records)`} icon={ShieldCheck} />
        <Stat label="Businesses" value={biz.length} hint={`${biz.filter((b) => b.verification === "verified").length} verified`} icon={Building2} />
        <Stat label="Campus clubs" value={clubs.length} hint={`${s.clubApps.filter((a) => ["Submitted", "Under review"].includes(a.status)).length} applications pending`} icon={School} />
        <Stat label="Pending verification" value={pendingV} icon={AlertTriangle} />
        <Stat label="Event registrations" value={events.reduce((a, e) => a + e.registered, 0).toLocaleString("en-IN")} icon={CalendarDays} />
        <Stat label="Award nominations" value={nominations.length + s.awardApps.length} icon={Trophy} />
        <Stat label="Mentorship requests" value={s.mentorship.length} icon={HeartHandshake} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card><CardHeader title="Membership growth" description="Registered members, last 6 months" /><div className="p-5"><LineChart data={growth} /></div></Card>
        <Card><CardHeader title="Members by division" /><div className="p-5"><HBarList data={byDiv} /></div></Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Needs attention" />
          <ul className="divide-y divide-ink-100 text-sm">
            <li className="flex items-center gap-3 px-5 py-3"><ShieldCheck className="size-4 text-amber-600" /><span className="flex-1">{pendingV} verification requests waiting</span><Button size="sm" variant="ghost" href="/admin/verification">Review</Button></li>
            <li className="flex items-center gap-3 px-5 py-3"><School className="size-4 text-amber-600" /><span className="flex-1">{s.clubApps.filter((a) => a.status !== "Approved" && a.status !== "Rejected").length} campus club applications (1 involves minors)</span><Button size="sm" variant="ghost" href="/admin/campus">Review</Button></li>
            <li className="flex items-center gap-3 px-5 py-3"><Flag className="size-4 text-red-600" /><span className="flex-1">3 user reports in moderation queue</span><Button size="sm" variant="ghost" href="/admin/users?tab=reports">Review</Button></li>
            <li className="flex items-center gap-3 px-5 py-3"><Gavel className="size-4 text-ink-500" /><span className="flex-1">Jury evaluations 6 of 15 complete</span><Button size="sm" variant="ghost" href="/admin/jury">Open</Button></li>
          </ul>
        </Card>
        <Card>
          <CardHeader title="Recent admin activity" action={<Link href="/admin/audit" className="text-sm font-medium text-brand-700">Audit log</Link>} />
          <ul className="divide-y divide-ink-100">{s.audit.slice(0, 5).map((a) => <li key={a.id} className="px-5 py-3"><p className="text-sm">{a.action}</p><p className="text-xs text-ink-500">{a.target} · {a.actor}</p></li>)}</ul>
        </Card>
      </div>
    </>
  );
}

// ───────── Users & roles (+ moderation)
export function AdminUsers() {
  const s = useDemo((s) => s);
  const initialTab = useSearchParams().get("tab");
  const [tab, setTab] = useState<"users" | "roles" | "reports">(initialTab === "reports" ? "reports" : "users");
  const [q, setQ] = useState("");
  const [roleF, setRoleF] = useState("");
  const [confirm, setConfirm] = useState<{ id: string; name: string; next: "Active" | "Suspended" } | null>(null);
  const [roleEdit, setRoleEdit] = useState<string | null>(null);
  const users = [
    ...founders.map((f) => ({ id: f.id, name: f.name, email: `${f.slug.split("-")[0]}@member.example`, roles: ["founder"], district: f.districtId, joined: f.joined, verification: (s.verification[f.id] ?? f.verification) as VerificationStatus })),
    ...mentors.map((m) => ({ id: m.id, name: m.name, email: `${m.slug.split("-")[0]}@member.example`, roles: ["mentor"], district: m.districtId, joined: "2025-06-01", verification: (m.verified ? "verified" : "pending") as VerificationStatus })),
  ].filter((u) => (!q || u.name.toLowerCase().includes(q.toLowerCase())) && (!roleF || u.roles.includes(roleF)));
  const perms = ["View public directory", "Manage own profile", "Create businesses", "Request mentorship", "Manage club members", "Review campus reports", "Verify users & businesses", "Manage events", "Manage awards & jury", "Publish content", "View analytics", "Manage roles"];
  const matrix: Record<string, number[]> = {
    Student: [1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], Founder: [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], Mentor: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "Club Admin": [1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0], "District Coord.": [1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0], "National Admin": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  };
  const reports = [
    { id: "ur1", subject: "Profile: “Quick Loan BD”", reason: "Spam or scam", by: "3 members", date: "2026-11-24" },
    { id: "ur2", subject: "Collaboration request from a new account", reason: "Harassment or unwanted contact", by: "1 member", date: "2026-11-23" },
    { id: "ur3", subject: "Event comment", reason: "Inappropriate content", by: "1 member", date: "2026-11-21" },
  ];
  const [resolved, setResolved] = useState<string[]>([]);
  return (
    <>
      <PageHeader title="Users & roles" description="Search members, manage roles and handle moderation reports." actions={<Button variant="outline" onClick={() => downloadCSV("ysb-users.csv", [["Name", "Roles", "District", "Joined", "Verification"], ...users.map((u) => [u.name, u.roles.join("|"), placeLabel(u.district), u.joined, u.verification])])}><Download className="size-4" /> Export CSV</Button>} />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: "users", label: "Users", count: users.length }, { value: "roles", label: "Roles & permissions" }, { value: "reports", label: "Moderation", count: reports.length - resolved.length }]} />
      {tab === "users" && (
        <>
          <div className="my-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" className="pl-9" aria-label="Search users" /></div>
            <Select value={roleF} onChange={(e) => setRoleF(e.target.value)} aria-label="Role filter" className="sm:w-48"><option value="">All roles</option><option value="founder">Founder</option><option value="mentor">Mentor</option></Select>
          </div>
          <Card>
            <Table head={["Member", "Roles", "District", "Joined", "Verification", "Status", ""]}>
              {users.map((u) => {
                const st = s.userStatus[u.id] ?? "Active";
                return (
                  <tr key={u.id}>
                    <Td><span className="flex items-center gap-2.5"><Avatar name={u.name} size={30} /><span><span className="block font-medium">{u.name}</span><span className="block text-xs text-ink-500">{u.email}</span></span></span></Td>
                    <Td>{u.roles.map((r) => <Badge key={r} tone="outline">{roleLabels[r as keyof typeof roleLabels]}</Badge>)}</Td>
                    <Td className="text-ink-500">{districtById(u.district)?.name}</Td>
                    <Td className="text-ink-500">{formatDate(u.joined)}</Td>
                    <Td><VerificationBadge status={u.verification} /></Td>
                    <Td><Badge tone={st === "Active" ? "green" : "red"}>{st}</Badge></Td>
                    <Td className="text-right whitespace-nowrap"><Button size="sm" variant="ghost" onClick={() => setRoleEdit(u.name)}>Roles</Button><Button size="sm" variant="ghost" className={st === "Active" ? "text-red-600" : ""} onClick={() => setConfirm({ id: u.id, name: u.name, next: st === "Active" ? "Suspended" : "Active" })}>{st === "Active" ? "Suspend" : "Reactivate"}</Button></Td>
                  </tr>
                );
              })}
            </Table>
          </Card>
        </>
      )}
      {tab === "roles" && (
        <Card className="mt-6">
          <CardHeader title="Permission matrix" description="Permissions are checked server-side in production; roles are bundles of permissions. Users can hold several roles." />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead><tr className="border-b border-ink-200 bg-ink-50 text-left text-xs text-ink-500"><th className="px-5 py-2.5 font-medium">Permission</th>{Object.keys(matrix).map((r) => <th key={r} className="px-3 py-2.5 text-center font-medium">{r}</th>)}</tr></thead>
              <tbody className="divide-y divide-ink-100">{perms.map((p, i) => <tr key={p}><td className="px-5 py-2.5">{p}</td>{Object.values(matrix).map((row, j) => <td key={j} className="px-3 py-2.5 text-center">{row[i] ? <Check className="mx-auto size-4 text-brand-600" /> : <span className="text-ink-300">—</span>}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </Card>
      )}
      {tab === "reports" && (
        <Card className="mt-6">
          <Table head={["Reported item", "Reason", "Reported by", "Date", ""]}>
            {reports.map((r) => (
              <tr key={r.id} className={cn(resolved.includes(r.id) && "opacity-50")}>
                <Td className="font-medium">{r.subject}</Td><Td><Badge tone={r.reason.startsWith("Harass") ? "red" : "amber"}>{r.reason}</Badge></Td><Td className="text-ink-500">{r.by}</Td><Td className="text-ink-500">{formatDate(r.date)}</Td>
                <Td className="text-right whitespace-nowrap">{resolved.includes(r.id) ? <Badge tone="green">Resolved</Badge> : <><Button size="sm" variant="ghost" onClick={() => { setResolved((x) => [...x, r.id]); actions.logAudit("Report dismissed", r.subject); toast("Report dismissed"); }}>Dismiss</Button><Button size="sm" variant="danger" onClick={() => { setResolved((x) => [...x, r.id]); actions.logAudit("Content removed after report", r.subject); toast("Content removed", "Logged in audit trail."); }}>Remove content</Button></>}</Td>
              </tr>
            ))}
          </Table>
        </Card>
      )}
      <ConfirmDialog open={!!confirm} onClose={() => setConfirm(null)} onConfirm={() => { actions.setUserStatus(confirm!.id, confirm!.name, confirm!.next); toast(`${confirm!.name} ${confirm!.next === "Suspended" ? "suspended" : "reactivated"}`, "Recorded in audit log."); }} title={confirm?.next === "Suspended" ? "Suspend this user?" : "Reactivate this user?"} body={confirm?.next === "Suspended" ? `${confirm?.name} won't be able to log in or appear in directories until reactivated.` : `${confirm?.name} will regain access.`} confirmLabel={confirm?.next === "Suspended" ? "Suspend" : "Reactivate"} danger={confirm?.next === "Suspended"} />
      <Modal open={!!roleEdit} onClose={() => setRoleEdit(null)} title={`Roles for ${roleEdit}`} footer={<><Button variant="outline" onClick={() => setRoleEdit(null)}>Cancel</Button><Button onClick={() => { actions.logAudit("Roles updated", roleEdit!); setRoleEdit(null); toast("Roles updated", "Recorded in audit log."); }}>Save roles</Button></>}>
        <div className="grid grid-cols-2 gap-2">{Object.entries(roleLabels).filter(([k]) => k !== "national_admin").map(([k, v]) => <label key={k} className="flex items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 text-sm"><input type="checkbox" className="accent-brand-600" defaultChecked={k === "founder"} /> {v}</label>)}</div>
        <Alert tone="warning" className="mt-4">Assigning National Admin requires Super Admin approval and two-factor authentication.</Alert>
      </Modal>
    </>
  );
}

// ───────── Verification
export function AdminVerification() {
  const s = useDemo((s) => s);
  const [tab, setTab] = useState<"founders" | "businesses" | "mentors">("founders");
  const [review, setReview] = useState<{ id: string; label: string; kind: string; status: VerificationStatus } | null>(null);
  const [note, setNote] = useState("");
  const statusTone = (v: VerificationStatus) => (v === "verified" ? "green" : v === "rejected" ? "red" : v === "not_submitted" ? "neutral" : "amber") as "green";
  const rows =
    tab === "founders"
      ? founders.map((f) => ({ id: f.id, label: f.name, sub: f.headline, status: (s.verification[f.id] ?? f.verification) as VerificationStatus, date: f.joined, docs: "National ID (front & back)" }))
      : tab === "businesses"
        ? allBusinesses(s).map((b) => ({ id: b.id, label: b.name, sub: `${b.category} · ${placeLabel(b.districtId)}`, status: b.verification, date: b.createdAt, docs: "Trade licence, TIN certificate" }))
        : mentors.map((m) => ({ id: m.id, label: m.name, sub: m.title, status: (s.verification[m.id] ?? (m.verified ? "verified" : "pending")) as VerificationStatus, date: "2025-06-01", docs: "CV, 2 references" }));
  const sorted = [...rows].sort((a, b) => Number(a.status === "verified") - Number(b.status === "verified"));
  const decide = (status: VerificationStatus) => {
    actions.setVerification(review!.id, review!.label, status);
    toast(`${review!.label}: ${verificationLabels[status]}`, "Decision logged in audit trail.");
    setReview(null);
    setNote("");
  };
  return (
    <>
      <PageHeader title="Verification" description="A verified badge appears only after an authorised admin approves. Every decision is audit-logged." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: "founders", label: "Founder identity" }, { value: "businesses", label: "Businesses" }, { value: "mentors", label: "Mentors" }]} />
      <Card className="mt-6">
        <Table head={["Applicant", "Submitted", "Documents", "Status", ""]}>
          {sorted.map((r) => (
            <tr key={r.id}>
              <Td><span className="flex items-center gap-2.5">{tab === "businesses" ? <Logo name={r.label} size={30} /> : <Avatar name={r.label} size={30} />}<span><span className="block font-medium">{r.label}</span><span className="block text-xs text-ink-500">{r.sub}</span></span></span></Td>
              <Td className="text-ink-500">{formatDate(r.date)}</Td>
              <Td className="text-ink-500"><FileText className="mr-1 inline size-3.5" />{r.docs}</Td>
              <Td><Badge tone={statusTone(r.status)}>{verificationLabels[r.status]}</Badge></Td>
              <Td className="text-right"><Button size="sm" variant={r.status === "verified" ? "ghost" : "outline"} onClick={() => setReview({ id: r.id, label: r.label, kind: tab, status: r.status })}>{r.status === "verified" ? "Details" : "Review"}</Button></Td>
            </tr>
          ))}
        </Table>
      </Card>
      <Modal open={!!review} onClose={() => setReview(null)} title={`Review: ${review?.label}`} description={`Current status: ${review ? verificationLabels[review.status] : ""}`} size="lg"
        footer={<><Button variant="outline" onClick={() => decide("more_info")}>Request more info</Button><Button variant="danger" onClick={() => decide("rejected")}><X className="size-4" /> Reject</Button><Button onClick={() => decide("verified")}><Check className="size-4" /> Approve & verify</Button></>}>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {["Document 1", "Document 2"].map((d) => (
              <div key={d} className="flex h-36 flex-col items-center justify-center rounded-xl border border-dashed border-ink-300 bg-ink-50 text-sm text-ink-500"><Lock className="size-5" /><span className="mt-2">{d} · encrypted storage</span><span className="text-xs">Not available in prototype</span></div>
            ))}
          </div>
          <Field label="Reviewer note (internal)"><Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Reason for decision — stored in audit log" /></Field>
          <Alert tone="info">Approving confirms documents were reviewed. It does not certify legal status or financial credibility.</Alert>
        </div>
      </Modal>
    </>
  );
}

// ───────── Campus management
export function AdminCampus() {
  const s = useDemo((s) => s);
  const [tab, setTab] = useState<"applications" | "clubs" | "institutions">("applications");
  const tone = (st: string) => (st === "Approved" ? "green" : st === "Rejected" ? "red" : st === "Submitted" ? "blue" : "amber") as "green";
  return (
    <>
      <PageHeader title="Campus management" description="Review club applications, manage institutions and clubs." />
      <Tabs value={tab} onChange={setTab} tabs={[{ value: "applications", label: "Applications", count: s.clubApps.length }, { value: "clubs", label: "Clubs", count: clubs.length }, { value: "institutions", label: "Institutions", count: institutions.length }]} />
      <div className="mt-6 space-y-4">
        {tab === "applications" &&
          (s.clubApps.length ? s.clubApps.map((a) => (
            <Card key={a.id} className="p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2"><p className="font-semibold">{a.clubName}</p><Badge tone={tone(a.status)}>{a.status}</Badge>{a.minorsInvolved && <Badge tone="red"><ShieldCheck className="size-3" /> Safeguarding review</Badge>}</div>
                  <p className="text-sm text-ink-500">{a.institution} · {a.type} · {placeLabel(a.districtId)} · submitted {formatDate(a.created)}</p>
                  <p className="mt-3 text-sm text-ink-700">“{a.motivation}”</p>
                  <p className="mt-2 text-xs text-ink-500">Organiser: {a.organiser} · Faculty advisor: {a.advisor}</p>
                </div>
                {!["Approved", "Rejected"].includes(a.status) && (
                  <div className="flex flex-wrap gap-2">
                    {a.status === "Submitted" && <Button size="sm" variant="outline" onClick={() => { actions.setClubApp(a.id, "Under review"); toast("Moved to Under review"); }}>Start review</Button>}
                    <Button size="sm" variant="outline" onClick={() => { actions.setClubApp(a.id, "More information required"); toast("More information requested"); }}>Request info</Button>
                    <Button size="sm" variant="danger" onClick={() => { actions.setClubApp(a.id, "Rejected"); toast("Application rejected"); }}>Reject</Button>
                    <Button size="sm" onClick={() => { actions.setClubApp(a.id, "Approved"); toast("Club approved", "Club dashboard would be provisioned."); }}>Approve</Button>
                  </div>
                )}
              </div>
            </Card>
          )) : <EmptyState icon={School} title="No applications" body="New campus applications appear here." />)}
        {tab === "clubs" && (
          <Card>
            <Table head={["Club", "Institution", "Members", "Markets", "Faculty advisor"]}>
              {clubs.map((c) => { const i = institutions.find((x) => x.id === c.institutionId)!; return <tr key={c.id}><Td className="font-medium">{c.name}</Td><Td className="text-ink-500">{i.name}</Td><Td className="tabular-nums">{c.members}</Td><Td className="tabular-nums">{c.marketsHeld}</Td><Td>{c.facultyAdvisor}</Td></tr>; })}
            </Table>
          </Card>
        )}
        {tab === "institutions" && (
          <Card>
            <Table head={["Institution", "Type", "Location", "Club status"]}>
              {institutions.map((i) => <tr key={i.id}><Td className="font-medium">{i.name}</Td><Td>{i.type}</Td><Td className="text-ink-500">{placeLabel(i.districtId)}</Td><Td><Badge tone={i.clubStatus === "active" ? "green" : i.clubStatus === "pending" ? "amber" : "neutral"}>{i.clubStatus}</Badge></Td></tr>)}
            </Table>
          </Card>
        )}
      </div>
    </>
  );
}

// ───────── Events
export function AdminEvents() {
  const s = useDemo((s) => s);
  const [create, setCreate] = useState(false);
  const [manage, setManage] = useState<string | null>(null);
  const [f, setF] = useState({ title: "", type: "Startup Meetup", date: "2027-01-20", capacity: "100" });
  const ev = events.find((e) => e.slug === manage);
  const attendees = ev ? [{ name: "Nusrat Jahan", slug: ev.slug, mine: true }, ...founders.slice(2, 8).map((x) => ({ name: x.name, slug: x.slug, mine: false }))] : [];
  return (
    <>
      <PageHeader title="Events" description="Create events, manage registrations and record attendance." actions={<Button onClick={() => setCreate(true)}><Plus className="size-4" /> Create event</Button>} />
      <Card>
        <Table head={["Event", "Date", "Type", "Registrations", ""]}>
          {events.map((e) => (
            <tr key={e.id}>
              <Td><Link href={`/events/${e.slug}`} className="font-medium hover:text-brand-800">{e.title}</Link><p className="text-xs text-ink-500">{e.organizer}</p></Td>
              <Td className="whitespace-nowrap text-ink-500">{formatDate(e.date)}</Td><Td>{e.type}</Td>
              <Td><div className="w-32"><div className="flex justify-between text-xs"><span className="tabular-nums">{e.registered}</span><span className="text-ink-400">/{e.capacity}</span></div><div className="mt-1 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${Math.min(100, (e.registered / e.capacity) * 100)}%` }} /></div></div></Td>
              <Td className="text-right"><Button size="sm" variant="outline" onClick={() => setManage(e.slug)}>Participants</Button></Td>
            </tr>
          ))}
        </Table>
      </Card>
      <Modal open={create} onClose={() => setCreate(false)} title="Create event" footer={<><Button variant="outline" onClick={() => setCreate(false)}>Cancel</Button><Button disabled={f.title.trim().length < 5} onClick={() => { actions.logAudit("Event created (draft)", f.title); setCreate(false); toast("Event saved as draft", "Publishing to the public calendar requires the events API."); }}>Save draft</Button></>}>
        <div className="space-y-4">
          <Field label="Title"><Input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Type"><Select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{[...new Set(events.map((e) => e.type)), "CEO Roundtable", "Innovation Festival"].map((t) => <option key={t}>{t}</option>)}</Select></Field>
            <Field label="Date"><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
            <Field label="Capacity"><Input type="number" value={f.capacity} onChange={(e) => setF({ ...f, capacity: e.target.value })} /></Field>
          </div>
        </div>
      </Modal>
      <Modal open={!!ev} onClose={() => setManage(null)} title={ev?.title ?? ""} description="Participant list (sample) · attendance tracking" size="lg" footer={<Button variant="outline" onClick={() => downloadCSV(`${ev?.slug}-participants.csv`, [["Name", "Status"], ...attendees.map((a) => [a.name, "Registered"])])}><Download className="size-4" /> Export list</Button>}>
        <ul className="divide-y divide-ink-100">
          {attendees.map((a) => {
            const attended = a.mine ? !!s.eventRegs[ev!.slug]?.attended : false;
            return (
              <li key={a.name} className="flex items-center gap-3 py-2.5"><Avatar name={a.name} size={30} /><span className="flex-1 text-sm">{a.name}{a.mine && <span className="ml-2 text-xs text-ink-500">(demo founder)</span>}</span>
                {a.mine ? (attended ? <Badge tone="green">Checked in</Badge> : <Button size="sm" variant="outline" onClick={() => { if (!s.eventRegs[ev!.slug]) actions.registerEvent(ev!.slug, ev!.title, false); actions.markAttendance(ev!.slug); toast("Attendance recorded", "Certificate unlocked for the participant."); }}>Mark attended</Button>) : <Badge>Registered</Badge>}
              </li>
            );
          })}
        </ul>
      </Modal>
    </>
  );
}

// ───────── Awards & jury
export function AdminAwards() {
  const s = useDemo((s) => s);
  const all = [...nominations.map((n) => ({ ...n, own: false })), ...s.awardApps.map((a) => ({ id: a.id, categoryId: a.categoryId, businessId: a.businessId, founderId: "f1", status: a.status, submitted: a.submitted, own: true, jury: [] as string[], scores: undefined as Record<string, number> | undefined }))];
  const [cat, setCat] = useState("");
  const list = all.filter((n) => !cat || n.categoryId === cat);
  const byCat = awardCategories.map((c) => ({ label: c.name.replace("Best ", ""), value: all.filter((n) => n.categoryId === c.id).length })).filter((x) => x.value);
  return (
    <>
      <PageHeader title="Awards 2027" description="Nominations, eligibility, verification and results." actions={<><Button variant="outline" href="/admin/jury"><Gavel className="size-4" /> Jury</Button><Button variant="outline" onClick={() => downloadCSV("ysb-nominations.csv", [["Business", "Category", "Status", "Submitted"], ...all.map((n) => [findBusiness(n.businessId)?.name ?? n.businessId, n.categoryId, n.status, n.submitted])])}><Download className="size-4" /> Export</Button></>} />
      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Nominations" value={all.length} icon={Trophy} />
        <Stat label="Eligibility check" value={all.filter((n) => n.status === "Eligibility check").length} icon={ShieldCheck} />
        <Stat label="Under review" value={all.filter((n) => n.status === "Under review").length} icon={Eye} />
        <Stat label="Categories" value={awardCategories.length} icon={Activity} />
      </div>
      <Card className="mt-6"><CardHeader title="Nominations by category" /><div className="p-5"><HBarList data={byCat} /></div></Card>
      <div className="mt-6 flex justify-end"><Select value={cat} onChange={(e) => setCat(e.target.value)} className="w-64" aria-label="Category"><option value="">All categories</option>{awardCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select></div>
      <Card className="mt-3">
        <Table head={["Venture", "Category", "Submitted", "Jury", "Status"]}>
          {list.map((n) => { const b = allBusinesses(s).find((x) => x.id === n.businessId); return (
            <tr key={n.id}><Td className="font-medium">{b?.name}{n.own && <Badge tone="blue" className="ml-2">New</Badge>}</Td><Td>{awardCategories.find((c) => c.id === n.categoryId)?.name}</Td><Td className="text-ink-500">{formatDate(n.submitted)}</Td><Td className="text-ink-500">{n.jury?.length ? n.jury.map((j) => jury.find((x) => x.id === j)?.name.split(" ").slice(-1)[0]).join(", ") : "Unassigned"}</Td><Td><Badge tone={n.status === "Under review" ? "blue" : "amber"}>{n.status}</Badge></Td></tr>
          ); })}
        </Table>
      </Card>
      <Alert tone="info" className="mt-6" title="Results publishing is locked">Finalists can be published only after all jury evaluations are submitted (6 of 15 complete).</Alert>
    </>
  );
}

export function AdminJury() {
  const s = useDemo((s) => s);
  const [assign, setAssign] = useState(false);
  const [sel, setSel] = useState({ jury: jury[0].id, nomination: nominations[0].id });
  const [view, setView] = useState<string | null>(null);
  const scored = nominations.find((n) => n.id === view);
  return (
    <>
      <PageHeader title="Jury management" description="Jury members see only their assigned nominations. Submitted scores are locked." actions={<Button onClick={() => setAssign(true)}><Plus className="size-4" /> Assign nomination</Button>} />
      <div className="grid gap-4 md:grid-cols-3">
        {jury.map((j) => (
          <Card key={j.id} className="p-5">
            <div className="flex items-center gap-3"><Avatar name={j.name} size={40} /><div><p className="font-medium">{j.name}</p><p className="text-xs text-ink-500">{j.expertise}</p></div></div>
            <div className="mt-4 flex justify-between text-sm"><span className="text-ink-500">Evaluations</span><span className="font-medium tabular-nums">{j.completed}/{j.assigned}</span></div>
            <div className="mt-1.5 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 rounded-full bg-brand-600" style={{ width: `${(j.completed / j.assigned) * 100}%` }} /></div>
            <p className="mt-3 text-xs text-ink-500">Conflict of interest: {j.coi}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader title="Submitted evaluations" />
        <Table head={["Nomination", "Category", "Jury", "Total", ""]}>
          {nominations.filter((n) => n.scores).map((n) => { const total = Object.values(n.scores!).reduce((a, b) => a + b, 0); return <tr key={n.id}><Td className="font-medium">{findBusiness(n.businessId)?.name}</Td><Td>{awardCategories.find((c) => c.id === n.categoryId)?.name}</Td><Td>Ms. Tahira Islam</Td><Td className="tabular-nums">{total}/60</Td><Td className="text-right"><Button size="sm" variant="ghost" onClick={() => setView(n.id)}><Lock className="size-3.5" /> View (locked)</Button></Td></tr>; })}
        </Table>
      </Card>
      <Modal open={assign} onClose={() => setAssign(false)} title="Assign nomination to jury" footer={<><Button variant="outline" onClick={() => setAssign(false)}>Cancel</Button><Button onClick={() => { const j = jury.find((x) => x.id === sel.jury)!; const n = nominations.find((x) => x.id === sel.nomination)!; actions.logAudit("Assigned jury", `${findBusiness(n.businessId)?.name} → ${j.name}`); setAssign(false); toast("Jury assigned", "Logged in audit trail. Jury member must confirm no conflict of interest."); }}>Assign</Button></>}>
        <div className="space-y-4">
          <Field label="Nomination"><Select value={sel.nomination} onChange={(e) => setSel({ ...sel, nomination: e.target.value })}>{nominations.map((n) => <option key={n.id} value={n.id}>{findBusiness(n.businessId)?.name} — {awardCategories.find((c) => c.id === n.categoryId)?.name}</option>)}</Select></Field>
          <Field label="Jury member"><Select value={sel.jury} onChange={(e) => setSel({ ...sel, jury: e.target.value })}>{jury.map((j) => <option key={j.id} value={j.id}>{j.name}</option>)}</Select></Field>
        </div>
      </Modal>
      <Modal open={!!scored} onClose={() => setView(null)} title={`Scores — ${scored ? findBusiness(scored.businessId)?.name : ""}`} description="Read-only. Corrections require a logged reason and second-admin approval.">
        {scored?.scores && <ul className="divide-y divide-ink-100">{Object.entries(scored.scores).map(([k, v]) => <li key={k} className="flex justify-between py-2.5 text-sm"><span>{k}</span><span className="font-medium tabular-nums">{v}/10</span></li>)}</ul>}
      </Modal>
      <p className="mt-4 text-xs text-ink-500">{s.audit.filter((a) => a.action.includes("jury")).length} jury-related entries in the audit log.</p>
    </>
  );
}

// ───────── Mentors
export function AdminMentors() {
  const s = useDemo((s) => s);
  return (
    <>
      <PageHeader title="Mentors" description="Mentor roster, availability and mentorship activity." />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Mentors" value={mentors.length} icon={HeartHandshake} />
        <Stat label="Accepting requests" value={mentors.filter((m) => m.availability === "open").length} icon={Check} />
        <Stat label="Open requests" value={s.mentorship.filter((m) => m.status === "Pending").length} icon={MessageSquareWarning} />
      </div>
      <Card className="mt-6">
        <Table head={["Mentor", "Expertise", "Availability", "Sessions", "Verified"]}>
          {mentors.map((m) => <tr key={m.id}><Td><Link href={`/mentors/${m.slug}`} className="flex items-center gap-2.5"><Avatar name={m.name} size={30} /><span className="font-medium">{m.name}</span></Link></Td><Td className="text-ink-500">{m.expertise.slice(0, 2).join(", ")}</Td><Td><Badge tone={m.availability === "open" ? "green" : m.availability === "limited" ? "amber" : "neutral"}>{m.availability}</Badge></Td><Td className="tabular-nums">{m.sessions}</Td><Td>{m.verified ? <VerificationBadge status="verified" /> : <Badge tone="amber">Pending</Badge>}</Td></tr>)}
        </Table>
      </Card>
    </>
  );
}

// ───────── Content CMS
export function AdminContent() {
  const s = useDemo((s) => s);
  const [tab, setTab] = useState<"stories" | "news" | "learning" | "pages">("stories");
  const [edit, setEdit] = useState<{ id: string; title: string; slug: string } | null>(null);
  const items = tab === "stories" ? stories.map((x) => ({ id: x.id, title: x.title, slug: x.slug, date: x.date, cat: x.category })) : tab === "news" ? news.map((x) => ({ id: x.id, title: x.title, slug: x.slug, date: x.date, cat: x.category })) : tab === "learning" ? learning.map((x) => ({ id: x.id, title: x.title, slug: x.slug, date: "2026-09-01", cat: x.format })) : ["Homepage hero", "About — Mission & Vision", "Governance", "Footer", "Privacy Policy", "Child Safeguarding Policy"].map((t, i) => ({ id: "pg" + i, title: t, slug: t.toLowerCase().replace(/[^a-z]+/g, "-"), date: "2026-11-01", cat: "Page" }));
  const pending = [{ id: "cs1", title: "How we sold 500 pitha boxes in one weekend", author: "Maliha Rahman (member)" }];
  return (
    <>
      <PageHeader title="Content (CMS)" description="Draft, preview, publish and unpublish. Community submissions are moderated first." actions={<Button onClick={() => setEdit({ id: "new", title: "", slug: "" })}><Plus className="size-4" /> New</Button>} />
      <Card className="mb-6">
        <CardHeader title="Moderation queue" description="Community-submitted stories" />
        <ul className="divide-y divide-ink-100">{pending.map((p) => { const st = s.contentStatus[p.id]; return <li key={p.id} className="flex flex-wrap items-center gap-3 px-5 py-3"><span className="flex-1 text-sm"><span className="font-medium">{p.title}</span> <span className="text-ink-500">· {p.author}</span></span>{st ? <Badge tone={st === "Published" ? "green" : "neutral"}>{st}</Badge> : <><Button size="sm" variant="outline" onClick={() => actions.setContentStatus(p.id, p.title, "Unpublished")}>Reject</Button><Button size="sm" onClick={() => { actions.setContentStatus(p.id, p.title, "Published"); toast("Story approved"); }}>Approve</Button></>}</li>; })}</ul>
      </Card>
      <Tabs value={tab} onChange={setTab} tabs={[{ value: "stories", label: "Founder stories" }, { value: "news", label: "News" }, { value: "learning", label: "Learning" }, { value: "pages", label: "Pages & policies" }]} />
      <Card className="mt-6">
        <Table head={["Title", "Category", "Updated", "Status", ""]}>
          {items.map((it) => { const st = s.contentStatus[it.id] ?? "Published"; return (
            <tr key={it.id}><Td className="font-medium">{it.title}<p className="text-xs font-normal text-ink-400">/{it.slug}</p></Td><Td>{it.cat}</Td><Td className="text-ink-500">{formatDate(it.date)}</Td><Td><Badge tone={st === "Published" ? "green" : st === "Draft" ? "amber" : "neutral"}>{st}</Badge></Td>
              <Td className="text-right whitespace-nowrap"><Button size="sm" variant="ghost" onClick={() => setEdit(it)}>Edit</Button><Button size="sm" variant="ghost" onClick={() => { const next = st === "Published" ? "Unpublished" : "Published"; actions.setContentStatus(it.id, it.title, next); toast(`${next}`, it.title); }}>{st === "Published" ? "Unpublish" : "Publish"}</Button></Td></tr>
          ); })}
        </Table>
      </Card>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id === "new" ? "New content" : "Edit content"} size="lg" footer={<><Button variant="outline" onClick={() => { actions.setContentStatus(edit!.id, edit!.title || "Untitled", "Draft"); setEdit(null); toast("Saved as draft"); }}>Save draft</Button><Button onClick={() => { actions.setContentStatus(edit!.id, edit!.title || "Untitled", "Published"); setEdit(null); toast("Published"); }}>Publish</Button></>}>
        <div className="space-y-4">
          <Field label="Title"><Input defaultValue={edit?.title} onChange={(e) => edit && (edit.title = e.target.value)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Slug"><Input defaultValue={edit?.slug} /></Field><Field label="Schedule (optional)"><Input type="datetime-local" /></Field></div>
          <Field label="Body"><Textarea rows={6} placeholder="Write in English or বাংলা…" /></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="SEO title"><Input /></Field><Field label="SEO description"><Input /></Field></div>
        </div>
      </Modal>
    </>
  );
}

// ───────── Reports & analytics
export function AdminReports() {
  const reportsList = [
    ["Monthly activity", "Nov 2026", "Members, events, campus activity"],
    ["Quarterly activity", "Q4 2026", "Programme delivery against plan"],
    ["Annual impact", "2026", "Impact metrics for partners & donors"],
    ["Campus performance", "Nov 2026", "Club membership, markets, reports submitted"],
    ["District performance", "Nov 2026", "Participation by district"],
    ["Event performance", "2026", "Registrations, attendance, satisfaction"],
    ["Membership growth", "2026", "New members by role and division"],
    ["Founder ecosystem growth", "2026", "Founders, businesses, verification rate"],
  ];
  return (
    <>
      <PageHeader title="Reports" description="Generate organisational reports for nonprofit reporting and partners." />
      <Alert tone="warning" className="mb-6" title="Prototype export">CSV exports here contain demo records only. Production reports query live, audited data.</Alert>
      <div className="grid gap-4 md:grid-cols-2">
        {reportsList.map(([t, p, d]) => (
          <Card key={t} className="flex items-center gap-4 p-5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><FileText className="size-5" /></span>
            <div className="flex-1"><p className="font-medium">{t} report</p><p className="text-sm text-ink-500">{d} · {p}</p></div>
            <Button size="sm" variant="outline" onClick={() => downloadCSV(`ysb-${t.toLowerCase().replace(/ /g, "-")}.csv`, [["Division", "Members", "Founders", "Businesses", "Clubs"], ...divisions.map((dv) => [dv.name, founders.filter((f) => districtById(f.districtId)?.divisionId === dv.id).length * 120, founders.filter((f) => districtById(f.districtId)?.divisionId === dv.id).length, allBusinesses({ createdBusinesses: [], businessEdits: {}, verification: {} } as never).filter((b) => districtById(b.districtId)?.divisionId === dv.id).length, clubs.filter((c) => districtById(institutions.find((i) => i.id === c.institutionId)!.districtId)?.divisionId === dv.id).length])])}><Download className="size-4" /> CSV</Button>
          </Card>
        ))}
      </div>
    </>
  );
}

export function AdminAnalytics() {
  const byCat = useMemo(() => {
    const m: Record<string, number> = {};
    allBusinesses({ createdBusinesses: [], businessEdits: {}, verification: {} } as never).forEach((b) => (m[b.category] = (m[b.category] ?? 0) + 1));
    return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([label, value]) => ({ label, value }));
  }, []);
  const distTop = districts.slice(0, 64).map((d, i) => ({ label: d.name, value: Math.round(((i * 7919) % 400) + (d.id === "dhaka" ? 3200 : d.id === "chattogram" ? 1500 : 60)) })).sort((a, b) => b.value - a.value).slice(0, 8);
  return (
    <>
      <PageHeader title="Analytics" description="Participation across the ecosystem." actions={<DemoNote />} />
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <Stat label="Active members (30d)" value="7,912" delta="+6%" icon={Activity} />
        <Stat label="Districts reached" value="52 / 64" icon={Users} />
        <Stat label="Event attendance rate" value="71%" icon={CalendarDays} />
        <Stat label="Opportunities published" value={opportunities.length} icon={Trophy} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card><CardHeader title="Registrations by month" /><div className="p-5"><BarChart data={["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"].map((m, i) => ({ label: m, value: [1180, 1450, 1250, 1440, 1540, 1540][i] }))} highlight="Nov" /></div></Card>
        <Card><CardHeader title="Top districts by members" /><div className="p-5"><HBarList data={distTop} /></div></Card>
        <Card><CardHeader title="Businesses by category" description="Live demo records" /><div className="p-5"><HBarList data={byCat} /></div></Card>
        <Card><CardHeader title="Members by role" /><div className="p-5"><StackBar data={[{ label: "Students", value: 11200 }, { label: "Founders", value: 4620 }, { label: "Mentors", value: 410 }, { label: "Investors", value: 90 }, { label: "Other", value: 2100 }]} /></div></Card>
      </div>
    </>
  );
}

export function AdminAudit() {
  const audit = useDemo((s) => s.audit);
  const [q, setQ] = useState("");
  const list = audit.filter((a) => !q || [a.action, a.target, a.actor].join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Audit log" description="Append-only record of administrative decisions. Entries cannot be edited or deleted." actions={<Button variant="outline" onClick={() => downloadCSV("ysb-audit-log.csv", [["Time", "Actor", "Action", "Target"], ...audit.map((a) => [a.at, a.actor, a.action, a.target])])}><Download className="size-4" /> Export</Button>} />
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by action, target or actor" className="mb-4 max-w-md" aria-label="Filter audit log" />
      <Card>
        <Table head={["Time", "Actor", "Action", "Target"]}>
          {list.map((a) => <tr key={a.id}><Td className="whitespace-nowrap tabular-nums text-ink-500">{a.at.replace("T", " ").slice(0, 16)}</Td><Td>{a.actor}</Td><Td className="font-medium">{a.action}</Td><Td className="text-ink-700">{a.target}</Td></tr>)}
        </Table>
      </Card>
    </>
  );
}

export function AdminSettings() {
  const [f, setF] = useState({ publicReg: true, schools: true, investorVis: true, messaging: false, emailNotif: false, twoFA: true });
  const set = (k: keyof typeof f) => (v: boolean) => { setF({ ...f, [k]: v }); actions.logAudit("Platform setting changed", `${k} → ${v}`); };
  return (
    <>
      <PageHeader title="Platform settings" description="Changes are audit-logged." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card><CardHeader title="Membership" /><div className="divide-y divide-ink-100 px-5">
          <Switch checked={f.publicReg} onChange={set("publicReg")} label="Open public registration" />
          <Switch checked={f.schools} onChange={set("schools")} label="Allow school-level (under 18) members" description="Applies guardian consent and privacy-by-default" />
          <Switch checked={f.investorVis} onChange={set("investorVis")} label="Investor discovery" description="Verified businesses can opt in" />
        </div></Card>
        <Card><CardHeader title="Safety & communication" /><div className="divide-y divide-ink-100 px-5">
          <Switch checked={f.messaging} onChange={set("messaging")} label="Direct messaging (beta)" description="Off for MVP. Requires message requests, block/report and rate limits." />
          <Switch checked={f.emailNotif} onChange={set("emailNotif")} label="Email notifications" description="Email provider not configured" />
          <Switch checked={f.twoFA} onChange={set("twoFA")} label="Require 2FA for admins" />
        </div></Card>
        <Card><CardHeader title="Configurable lists" /><div className="space-y-2 p-5 text-sm text-ink-700"><p>Business categories · Award categories · Event types · Verification requirements · Geography (8 divisions, 64 districts)</p><Button variant="outline" size="sm" onClick={() => toast("List editors are a planned CMS feature", undefined, "info")}>Manage lists</Button></div></Card>
        <Card><CardHeader title="Integrations" /><ul className="divide-y divide-ink-100 text-sm">{[["Database (PostgreSQL)", "Not connected"], ["File storage (Cloudflare R2)", "Not connected"], ["Email (Resend)", "Not connected"], ["Authentication (Auth.js)", "Simulated"]].map(([k, v]) => <li key={k} className="flex justify-between px-5 py-3"><span>{k}</span><Badge tone="amber">{v}</Badge></li>)}</ul></Card>
      </div>
      <p className="mt-6 text-xs text-ink-500">Personas available: {personas.length}</p>
    </>
  );
}
