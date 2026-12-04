"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { personas, roleLabels } from "@ysb/shared";
import { actions, toast } from "@/lib/store";
import { Alert, Avatar, Button, Field, Input } from "@/components/ui/primitives";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const go = (id: string) => {
    actions.login(id);
    const p = personas.find((x) => x.id === id)!;
    toast(`Signed in as ${p.name}`, `${roleLabels[p.roles[0]]} · demo account`);
    router.push(p.roles[0] === "national_admin" ? "/admin" : "/dashboard");
  };
  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-semibold tracking-tight">Log in</h1>
      <p className="mt-2 text-ink-500">Welcome back. New here? <Link href="/register" className="font-medium text-brand-700 hover:underline">Create an account</Link></p>
      <form
        noValidate
        className="mt-8 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const p = personas.find((x) => x.email === email.trim().toLowerCase());
          if (!p || pw !== "demo1234") return setErr("Email or password is incorrect. Demo accounts use the password demo1234.");
          setErr("");
          go(p.id);
        }}
      >
        {err && <Alert tone="error">{err}</Alert>}
        <Field label="Email" htmlFor="email"><Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nusrat@demo.ysb" aria-invalid={!!err} /></Field>
        <Field label="Password" htmlFor="pw">
          <div className="relative">
            <Input id="pw" type={show ? "text" : "password"} autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={!!err} className="pr-10" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400" aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
          </div>
        </Field>
        <div className="flex justify-end"><Link href="/forgot-password" className="text-sm text-brand-700 hover:underline">Forgot password?</Link></div>
        <Button type="submit" size="lg" className="w-full">Log in</Button>
      </form>
      <div className="my-8 flex items-center gap-3 text-xs text-ink-400"><span className="h-px flex-1 bg-ink-200" /> or explore with a demo account <span className="h-px flex-1 bg-ink-200" /></div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {personas.map((p) => (
          <li key={p.id}>
            <button onClick={() => go(p.id)} className="group flex w-full items-center gap-3 rounded-xl border border-ink-200 p-3 text-left transition hover:border-brand-600 hover:bg-brand-50/50">
              <Avatar name={p.name} size={34} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{roleLabels[p.roles[0]]}</span>
                <span className="block truncate text-xs text-ink-500">{p.name}{p.roles.length > 1 ? ` · +${p.roles.length - 1} role` : ""}</span>
              </span>
              <ArrowRight className="size-4 text-ink-300 group-hover:text-brand-700" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
