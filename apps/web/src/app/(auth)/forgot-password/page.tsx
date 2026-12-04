"use client";
import { useState } from "react";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Alert, Button, Field, Input } from "@/components/ui/primitives";

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="w-full max-w-md">
      {sent ? (
        <div>
          <MailCheck className="size-10 text-brand-600" />
          <h1 className="mt-4 text-2xl font-semibold tracking-tight">Check your inbox</h1>
          <p className="mt-2 text-ink-500">If an account exists for {email}, a reset link would be sent.</p>
          <Alert tone="warning" className="mt-6" title="Email delivery is not connected in this prototype">The production flow issues a single-use, time-limited token via the configured email provider (see docs/SECURITY.md).</Alert>
          <Button href="/login" variant="outline" className="mt-6">Back to log in</Button>
        </div>
      ) : (
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email"); setSent(true); }} className="space-y-5">
          <div><h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1><p className="mt-2 text-ink-500">We&apos;ll send a reset link to your email.</p></div>
          <Field label="Email" error={err}><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} /></Field>
          <Button type="submit" size="lg" className="w-full">Send reset link</Button>
          <p className="text-center text-sm"><Link href="/login" className="text-brand-700 hover:underline">Back to log in</Link></p>
        </form>
      )}
    </div>
  );
}
