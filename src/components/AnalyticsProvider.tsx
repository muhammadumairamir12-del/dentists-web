"use client";

import { useEffect } from "react";
import { getPublicAnalytics } from "@/lib/firebase";

export function AnalyticsProvider() {
  useEffect(() => {
    void getPublicAnalytics();
  }, []);

  return null;
}
