"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, GraduationCap, Rocket, Users, HeartHandshake, LineChart, School, MailCheck } from "lucide-react";
import { divisions, districtsOf, categories, personas, type Role } from "@ysb/shared";
import { actions, toast } from "@/lib/store";
import { cn } from "@/lib/cn";
import { Alert, Button, Field, Select } from "@/components/ui/primitives";

const roles: { role: Role; title: string; body: string; icon: React.ElementType; persona: string }[] = [
  { role: "student", title: "Student", body: "Join a campus club, learn and enter competitions.", icon: GraduationCap, persona: "p-student" },
  { role: "founder", title: "Founder", body: "Create your founder profile and register ventures.", icon: Rocket, persona: "p-founder" },
  { role: "cofounder", title: "Co-founder", body: "Link yourself to a venture your team runs.", icon: Users, persona: "p-founder" },
  { role: "mentor", title: "Mentor", body: "Share expertise and manage mentorship requests.", icon: HeartHandshake, persona: "p-mentor" },
  { role: "investor", title: "Investor", body: "Discover verified startups through approved workflows.", icon: LineChart, persona: "p-investor" },
  { role: "club_admin", title: "Campus club executive", body: "Run your club, members and Startup Market.", icon: School, persona: "p-club" },
];
export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Role[]>([]);
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [reg, setReg] = useState<{ name: string; minor: boolean } | null>(null);
  useEffect(() => { try { setReg(JSON.parse(sessionStorage.getItem("ysb-reg") ?? "null")); } catch {} }, []);
  const finish = () => {
    const first = roles.find((r) => r.role === picked[0])!;
    actions.login(first.persona);
    const p = personas.find((x) => x.id === first.persona)!;
    toast("Profile set up", `Continuing with the ${p.name} sample account so you can explore a populated dashboard.`, "info");
    router.push("/dashboard");
  };
  return (
    <div className="w-full max-w-xl">
      <p className="text-sm text-ink-500">Step {step + 1} of 3</p>
      <div className="mt-2 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className={cn("h-1 flex-1 rounded-full", i <= step ? "bg-brand-600" : "bg-ink-200")} />)}</div>
      {step === 0 && (
        <>
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-brand-50 p-4 text-sm text-brand-900"><MailCheck className="size-5 shrink-0" /> Welcome{reg ? `, ${reg.name.split(" ")[0]}` : ""}! In production you&apos;d confirm your email first. Here we&apos;ll skip to setting up your profile.</div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">How will you use YSB?</h1>
          <p className="mt-1 text-ink-500">Pick all that apply — you can hold several roles and switch between them.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {roles.map((r) => {
              const on = picked.includes(r.role);
              const blocked = reg?.minor && (r.role === "mentor" || r.role === "investor");
              return (
                <button key={r.role} disabled={blocked} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== r.role) : [...p, r.role]))} className={cn("relative rounded-xl border p-4 text-left transition disabled:opacity-40", on ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-ink-200 hover:border-ink-300")} aria-pressed={on}>
                  {on && <Check className="absolute top-3 right-3 size-4 text-brand-700" />}
                  <r.icon className="size-5 text-brand-700" />
                  <p className="mt-3 font-medium">{r.title}</p>
                  <p className="mt-0.5 text-sm text-ink-500">{blocked ? "Available from age 18" : r.body}</p>
                </button>
              );
            })}
          </div>
          <Button size="lg" className="mt-8 w-full" disabled={!picked.length} onClick={() => setStep(1)}>Continue</Button>
        </>
      )}
      {step === 1 && (
        <>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">Where are you based?</h1>
          <p className="mt-1 text-ink-500">Helps us show local events, clubs and founders.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Division"><Select value={division} onChange={(e) => { setDivision(e.target.value); setDistrict(""); }}><option value="">Select…</option>{divisions.map((d) => <option key={d.id} value={d.id}>{d.name} · {d.nameBn}</option>)}</Select></Field>
            <Field label="District"><Select value={district} disabled={!division} onChange={(e) => setDistrict(e.target.value)}><option value="">Select…</option>{division && districtsOf(division).map((d) => <option key={d.id} value={d.id}>{d.name} · {d.nameBn}</option>)}</Select></Field>
          </div>
          <div className="mt-8 flex gap-3"><Button variant="outline" size="lg" onClick={() => setStep(0)}>Back</Button><Button size="lg" className="flex-1" disabled={!district} onClick={() => setStep(2)}>Continue</Button></div>
        </>
      )}
      {step === 2 && (
        <>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">What are you interested in?</h1>
          <p className="mt-1 text-ink-500">Choose up to 5 — we&apos;ll tailor suggestions.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.filter((c) => c !== "Other").map((c) => {
              const on = interests.includes(c);
              return <button key={c} onClick={() => setInterests((p) => (on ? p.filter((x) => x !== c) : p.length < 5 ? [...p, c] : p))} className={cn("rounded-full border px-3.5 py-1.5 text-sm transition", on ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 hover:border-ink-300")} aria-pressed={on}>{c}</button>;
            })}
          </div>
          <Alert tone="info" className="mt-6" title="Prototype note">Accounts aren&apos;t stored on a server. After this step you&apos;ll continue with a sample account for your first role so the dashboard has realistic data.</Alert>
          <div className="mt-8 flex gap-3"><Button variant="outline" size="lg" onClick={() => setStep(1)}>Back</Button><Button size="lg" className="flex-1" onClick={finish}>Go to my dashboard</Button></div>
        </>
      )}
    </div>
  );
}
