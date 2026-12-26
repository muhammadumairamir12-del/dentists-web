"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { requestNotificationPermission } from "@/lib/firebase";
import type { StaffRole } from "@/lib/staff-auth";

interface AdminShellProps {
  children: React.ReactNode;
  user: {
    uid: string;
    email: string;
    name: string;
    role: StaffRole;
  };
  title?: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: string;
  roles: StaffRole[];
}

// Version 1 explicitly hides: lab orders, recall board, attendance, leave request.
const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/admin", icon: "dashboard", roles: ["admin"] },
  { label: "Front Desk", href: "/receptionist", icon: "desk", roles: ["receptionist"] },
  { label: "My Schedule", href: "/dentist/schedule", icon: "calendar_today", roles: ["dentist"] },
  { label: "Calendar", href: "/admin/calendar", icon: "calendar_month", roles: ["admin", "receptionist"] },
  { label: "Appointments", href: "/admin/appointments", icon: "event_note", roles: ["admin", "receptionist", "dentist"] },
  { label: "Patients", href: "/admin/patients", icon: "group", roles: ["admin", "receptionist", "dentist"] },
  { label: "Doctors & Staff", href: "/admin/staff", icon: "medical_information", roles: ["admin"] },
  { label: "Services", href: "/admin/services", icon: "dentistry", roles: ["admin"] },
  { label: "Schedule", href: "/admin/schedule", icon: "schedule", roles: ["admin"] },
  { label: "Messages", href: "/admin/messages", icon: "chat_bubble_outline", badge: "3", roles: ["admin", "receptionist"] },
  { label: "Website Content", href: "/admin/website-content", icon: "web", roles: ["admin"] },
  { label: "Reports", href: "/admin/reports", icon: "bar_chart", roles: ["admin"] },
  { label: "Notifications", href: "/admin/notifications", icon: "notifications", roles: ["admin", "receptionist", "dentist"] },
  { label: "Settings", href: "/admin/settings", icon: "settings", roles: ["admin"] },
  { label: "Activity Log", href: "/admin/activity-log", icon: "history", roles: ["admin"] },
];

function playAlertChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore autoplay restrictions
  }
}

export function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [pushStatus, setPushStatus] = useState<"idle" | "enabled" | "denied">("idle");
  const prevUnreadRef = useRef(0);

  const visibleNav = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  useEffect(() => {
    let active = true;
    async function pollNotifications() {
      try {
        const res = await fetch("/api/staff/notifications");
        if (!res.ok) return;
        const data = (await res.json()) as {
          notifications?: { read?: boolean }[];
        };
        const count = (data.notifications || []).filter((n) => !n.read).length;
        if (active) {
          if (count > prevUnreadRef.current) {
            playAlertChime();
          }
          prevUnreadRef.current = count;
          setUnreadCount(count);
        }
      } catch {
        // Ignore transient poll errors
      }
    }
    pollNotifications();
    const timer = setInterval(pollNotifications, 20000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  async function handleEnablePush() {
    const token = await requestNotificationPermission();
    if (!token) {
      setPushStatus("denied");
      return;
    }
    try {
      await fetch("/api/staff/push-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setPushStatus("enabled");
      playAlertChime();
    } catch {
      setPushStatus("denied");
    }
  }

  async function handleSignOut() {
    await fetch("/api/staff/logout", { method: "POST" });
    router.push("/staff/login");
  }

  return (
    <div className="min-h-screen bg-soft-blue/40 flex">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-text/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Shared Admin Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-light-surface border-r border-light-outline-variant/80 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col overflow-y-auto">
          <div className="h-16 px-4 border-b border-light-outline-variant/60 flex items-center justify-between">
            <Link href={visibleNav[0]?.href || "/admin"} className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-md bg-soft-blue border border-light-outline-variant flex items-center justify-center text-button-blue">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  dentistry
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-navy-text leading-tight">
                  BrightNest
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant leading-tight capitalize">
                  {user.role} Portal
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md text-navy-text"
              aria-label="Close navigation"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <nav aria-label="Staff navigation" className="p-3 flex flex-col gap-1">
            {visibleNav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/admin" &&
                  item.href !== "/receptionist" &&
                  pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-md font-label text-label-md transition-colors ${
                    active
                      ? "bg-soft-blue text-button-blue border border-light-outline-variant"
                      : "text-light-on-surface-variant hover:bg-soft-blue/50 hover:text-navy-text"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-light-surface-container text-button-blue font-label text-label-sm">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-light-outline-variant/60 flex flex-col gap-2">
          <div className="rounded-md bg-soft-blue/60 border border-light-outline-variant px-3 py-2">
            <p className="font-label text-label-sm text-navy-text">
              Willowbrook Studio
            </p>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Open • 8:00 AM – 6:00 PM
            </p>
          </div>
          <Link
            href="/"
            className="text-center font-label text-label-sm text-button-blue hover:underline py-1"
          >
            View Public Website
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-light-surface border-b border-light-outline-variant/60 px-4 lg:px-gutter-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md border border-light-outline-variant text-navy-text"
              aria-label="Open navigation"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 rounded-md border border-light-outline-variant bg-soft-blue/40 px-3 py-1.5 w-72">
              <span className="material-symbols-outlined text-base text-light-on-surface-variant">
                search
              </span>
              <input
                type="search"
                placeholder="Search patients, booking ID, or doctor..."
                className="bg-transparent w-full font-body text-body-md text-navy-text focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleEnablePush}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-light-outline-variant bg-soft-blue/60 text-navy-text font-label text-label-sm hover:border-button-blue cursor-pointer"
            >
              <span className="material-symbols-outlined text-base text-button-blue">
                notifications_active
              </span>
              <span>
                {pushStatus === "enabled"
                  ? "Push Alerts On"
                  : pushStatus === "denied"
                  ? "Push Blocked"
                  : "Enable Push Alerts"}
              </span>
            </button>

            <Link
              href="/admin/notifications"
              className="relative p-2 rounded-md border border-light-outline-variant bg-light-surface text-navy-text hover:border-button-blue"
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined text-xl">
                notifications
              </span>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-button-blue text-light-on-primary font-label text-[10px] leading-none">
                  {unreadCount}
                </span>
              )}
            </Link>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface">
              <div className="w-7 h-7 rounded-full bg-button-blue text-light-on-primary font-label text-label-sm flex items-center justify-center">
                {user.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="text-left">
                <p className="font-label text-label-sm text-navy-text leading-tight">
                  {user.name}
                </p>
                <p className="font-label text-[11px] text-light-on-surface-variant leading-tight capitalize">
                  {user.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="px-3 py-1.5 rounded-md border border-light-outline-variant bg-light-surface font-label text-label-sm text-navy-text hover:border-light-error hover:text-light-error cursor-pointer"
            >
              Sign Out
            </button>

            <Link
              href="/admin/appointments"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-button-blue text-light-on-primary font-label text-label-sm hover:bg-light-on-primary-container"
            >
              <span className="material-symbols-outlined text-base">add</span>
              <span className="hidden sm:inline">New Booking</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-gutter-xl max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
