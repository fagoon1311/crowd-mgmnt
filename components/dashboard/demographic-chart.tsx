
"use client";

import { useMemo } from "react";

import {
  CartesianGrid,
  Line,
  LineChart,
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

import { useDemographics } from "@/hooks/use-dashboard";

export default function DemographicsChart() {
  const { data, isLoading, isError } = useDemographics();

  const demographicsData = useMemo(() => {
    return data?.buckets.map((bucket) => ({
      time: bucket.local,
      male: bucket.male,
      female: bucket.female,
    })) ?? [];
  }, [data]);

  return (
    <Card className="border-[#E4E7E9] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-[#202124]">
          Demographics Analysis
        </CardTitle>

        <CardDescription>
          Male and female visitor activity throughout the day
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-75 w-full">
          {isLoading && demographicsData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Loading demographics...
            </div>
          ) : isError ? (
            <div className="flex h-full items-center justify-center text-sm text-red-500">
              Failed to load demographics data.
            </div>
          ) : demographicsData.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No demographics data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={demographicsData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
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
                />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="male"
                  name="Male"
                  stroke="#075D58"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                />

                <Line
                  type="monotone"
                  dataKey="female"
                  name="Female"
                  stroke="#83B6AE"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="mt-4 flex justify-center gap-8">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#075D58]" />
            <span className="text-sm text-muted-foreground">Male</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#83B6AE]" />
            <span className="text-sm text-muted-foreground">Female</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
