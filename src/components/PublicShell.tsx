import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { AnalyticsProvider } from "./AnalyticsProvider";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AnalyticsProvider />
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
    </div>
  );
}
