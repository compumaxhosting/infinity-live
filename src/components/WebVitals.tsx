"use client";

import { useReportWebVitals } from "next/web-vitals";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string | number | boolean>,
    ) => void;
  }
}

export default function WebVitals() {
  useReportWebVitals((metric) => {
    if (typeof window.gtag !== "function") return;

    window.gtag("event", "web_vitals", {
      metric_id: metric.id,
      metric_name: metric.name,
      metric_value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value,
      ),
      metric_delta: Math.round(metric.delta),
      metric_rating: metric.rating ?? "unknown",
      page_path: window.location.pathname,
    });
  });

  return null;
}
