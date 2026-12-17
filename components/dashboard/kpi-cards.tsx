
"use client";

import { Clock3, Footprints, LucideIcon, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";

import {
  useFootfall,
  useDwell,
  useOccupancy,
} from "@/hooks/use-dashboard";
import { useLiveOccupancy } from "@/hooks/use-live-occupancy";

interface KPI {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export default function KPICards() {
  const {
    data: footfallData,
    isLoading: footfallLoading,
    isError: footfallError,
  } = useFootfall();

  const {
    data: dwellData,
    isLoading: dwellLoading,
    isError: dwellError,
  } = useDwell();

  const liveOccupancy = useLiveOccupancy()



  const kpiData: KPI[] = [
    {
      title: "Live Occupancy",
      value: liveOccupancy?.siteOccupancy?.toLocaleString("en-IN") ?? "--",
      description: "People currently inside selected site",
      icon: Users,
    },
    {
      title: "Today's Footfall",
      value: footfallLoading
        ? "Loading..."
        : footfallError
          ? "Unavailable"
          : (footfallData?.footfall?.toLocaleString("en-IN") ?? "—"),
      description: "Total visitors today",
      icon: Footprints,
    },
    {
      title: "Average Dwell Time",
      value: dwellLoading
        ? "Loading..."
        : dwellError
          ? "Unavailable"
          : dwellData
            ? `${dwellData.avgDwellMinutes.toFixed(1)} min`
            : "—",
      description: "Average visitor duration",
      icon: Clock3,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {kpiData.map((kpi) => {
        const Icon = kpi.icon;

        return (
          <Card
            key={kpi.title}
            className="border-[#E4E7E9] bg-white shadow-sm"
          >
            <CardContent className="flex items-start justify-between p-5">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </p>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#202124]">
                  {kpi.value}
                </h2>

                <p className="mt-2 text-xs text-muted-foreground">
                  {kpi.description}
                </p>
              </div>

              <div className="rounded-lg bg-[#E8F1EF] p-3">
                <Icon className="h-5 w-5 text-[#075D58]" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
