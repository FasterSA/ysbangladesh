"use client";
import { Suspense } from "react";
import { AdminUsers } from "@/components/dash/admin";

export default function Page() {
  return (
    <Suspense>
      <AdminUsers />
    </Suspense>
  );
}
