import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { getStaffSession } from "@/lib/staff-auth";

export default async function DentistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getStaffSession(["admin", "dentist"]);
  if (!session) {
    redirect("/staff/login");
  }

  return <AdminShell user={session}>{children}</AdminShell>;
}
