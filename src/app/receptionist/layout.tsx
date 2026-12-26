import React from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { getStaffSession } from "@/lib/staff-auth";

export default async function ReceptionistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getStaffSession(["admin", "receptionist"]);
  if (!session) {
    redirect("/staff/login");
  }

  return <AdminShell user={session}>{children}</AdminShell>;
}
