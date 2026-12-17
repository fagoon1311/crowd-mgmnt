"use client";

import { useLiveOccupancy } from "@/hooks/use-live-occupancy";

export default function LiveOccupancyListener() {
  useLiveOccupancy();

  return null;
}