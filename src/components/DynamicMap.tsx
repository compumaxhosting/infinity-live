"use client";

import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("@/components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div
      aria-label="Loading map"
      className="h-[400px] w-full animate-pulse bg-slate-100"
    />
  ),
});

export default function DynamicMap() {
  return <MapComponent />;
}
