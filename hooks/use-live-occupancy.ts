"use client";

import { useEffect, useState } from "react";
import { socket } from "@/lib/socket";
import { useSite } from "@/providers/site-provider";

interface LiveOccupancyData {
  ts: number;
  siteId: string;
  siteOccupancy: number;
  zoneId: string;
  zoneOccupancy: number;
  genderCount: {
    male: number;
    female: number;
  };
}
interface OccupancyState {
  siteOccupancy: number;
  genderCount: {
    male: number;
    female: number;
  };
}


export function useLiveOccupancy() {
  const { selectedSiteId } = useSite();

  const [occupancy, setOccupancy] = useState<OccupancyState | null>(null);

  useEffect(() => {
    if (!selectedSiteId) {
      console.log("[Live Occupancy] No site selected.");
      setOccupancy(null);
      return;
    }

    console.log("[Live Occupancy] Selected site:", selectedSiteId);

    setOccupancy(null);

    // const handleOccupancy = (data: LiveOccupancyData[]) => {
    //   console.log("[Live Occupancy] Event received:", data);
    //   console.log("[Live Occupancy] Selected site:", selectedSiteId);

    //   const currentSite = data.find((item) => item.siteId === selectedSiteId);

    //   if (!currentSite) {
    //     console.warn("[Live Occupancy] No matching site found.");
    //     return;
    //   }

    //   console.log("[Live Occupancy] Matching site:", currentSite);
    //   console.log("[Live Occupancy] Updating KPI:", currentSite.siteOccupancy);

    //   setOccupancy(currentSite.siteOccupancy);
    // };
    const handleOccupancy = (data: LiveOccupancyData) => {
      // console.log("[Live Occupancy] Event received:", data);
      // console.log("[Live Occupancy] Selected site:", selectedSiteId);
      // console.log("[Live Occupancy] Event site:", data.siteId);

      if (data.siteId !== selectedSiteId) {
        console.log("[Live Occupancy] Ignoring event for another site.");
        return;
      }

      // console.log("[Live Occupancy] Matching site found!");
      // console.log("[Live Occupancy] Updating occupancy:", data.siteOccupancy);

      setOccupancy({
        siteOccupancy: data.siteOccupancy,
        genderCount: data.genderCount,
      });
    };
    const handleConnect = () => {
      // console.log("[Socket] Connected:", socket.id);
    };

    const handleConnectError = (error: Error) => {
      console.error("[Socket] Connection error:", error.message);
    };
    const handleAnyEvent = (eventName: string, ...args: unknown[]) => {
      // console.log(`[Socket Event] ${eventName}`, args);
    };

    // Register listeners before connecting
    // Register listeners before connecting
    socket.on("live_occupancy", handleOccupancy);
    socket.on("connect", handleConnect);
    socket.on("connect_error", handleConnectError);
    socket.onAny(handleAnyEvent);

    if (!socket.connected) {
      console.log("[Socket] Connecting...");
      socket.connect();
    } else {
      console.log("[Socket] Already connected:", socket.id);
    }

    return () => {
      console.log("[Live Occupancy] Cleaning up site listener.");

      socket.off("live_occupancy", handleOccupancy);
      socket.off("connect", handleConnect);
      socket.off("connect_error", handleConnectError);
      socket.offAny(handleAnyEvent);
    };
  }, [selectedSiteId]);

  // Disconnect when the component using this hook unmounts
  useEffect(() => {
    return () => {
      console.log("[Socket] Disconnecting...");
      socket.disconnect();
    };
  }, []);

  return occupancy;
}
