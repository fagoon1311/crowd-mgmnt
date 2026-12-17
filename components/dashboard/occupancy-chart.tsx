"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { useOccupancy } from "@/hooks/use-dashboard";
import { useLiveOccupancy } from "@/hooks/use-live-occupancy";
import { useSite } from "@/providers/site-provider";

interface ChartPoint {
  time: string;
  occupancy: number;
}

export default function OccupancyChart() {
  const { selectedSiteId } = useSite();

  // Historical occupancy from REST API
  const { data: occupancyResponse, isLoading } = useOccupancy();

  // Current occupancy from Socket.IO
  const liveOccupancy = useLiveOccupancy();

  const [livePoint, setLivePoint] = useState<ChartPoint | null>(null);

  // Reset live point when the selected site changes
  useEffect(() => {
    setLivePoint(null);
  }, [selectedSiteId]);

  // Update chart whenever live occupancy changes
  useEffect(() => {
    if (liveOccupancy === null) {
      setLivePoint(null);
      return;
    }

    const time = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setLivePoint({
      time,
      occupancy: liveOccupancy.siteOccupancy,
    });
  }, [liveOccupancy]);

  // Map historical API response into Recharts format
  const historicalData = useMemo(() => {
    if (!occupancyResponse || occupancyResponse.siteId !== selectedSiteId) {
      return [];
    }

    return occupancyResponse.buckets.map((bucket) => ({
      time: bucket.local,
      occupancy: bucket.avg,
    }));
  }, [occupancyResponse, selectedSiteId]);

  const chartData = useMemo(() => {
    if (!livePoint) return historicalData;

    return [...historicalData, livePoint];
  }, [historicalData, livePoint]);

  return (
    <Card className="border-[#E4E7E9] bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="text-base font-semibold text-[#202124]">
            Overall Occupancy
          </CardTitle>

          <CardDescription className="mt-1">
            Crowd occupancy throughout the day
          </CardDescription>
        </div>

        <Badge
          variant="outline"
          className="gap-2 border-red-200 bg-red-50 text-red-600"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
          Live
        </Badge>
      </CardHeader>

      <CardContent>
        <div className="h-[300px] w-full">
          {isLoading && chartData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Loading occupancy data...
            </div>
          ) : chartData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Waiting for occupancy data...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="occupancyGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#83B6AE" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#83B6AE" stopOpacity={0.02} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9ECEF"
                />

                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#777F83", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#777F83", fontSize: 12 }}
                  tickCount={5}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E4E7E9",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [value, "Occupancy"]}
                />

                <Area
                  type="monotone"
                  dataKey="occupancy"
                  stroke="#075D58"
                  strokeWidth={2.5}
                  fill="url(#occupancyGradient)"
                  activeDot={{
                    r: 5,
                    fill: "#075D58",
                    stroke: "#FFFFFF",
                    strokeWidth: 2,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
