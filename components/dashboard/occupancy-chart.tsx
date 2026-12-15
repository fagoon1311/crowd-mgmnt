"use client"

"use client";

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

const occupancyData = [
  { time: "9 AM", occupancy: 120 },
  { time: "10 AM", occupancy: 280 },
  { time: "11 AM", occupancy: 450 },
  { time: "12 PM", occupancy: 620 },
  { time: "1 PM", occupancy: 580 },
  { time: "2 PM", occupancy: 720 },
  { time: "3 PM", occupancy: 850 },
  { time: "4 PM", occupancy: 780 },
  { time: "5 PM", occupancy: 960 },
  { time: "6 PM", occupancy: 1100 },
  { time: "7 PM", occupancy: 1248 },
];

export default function OccupancyChart() {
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
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={occupancyData}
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
                  <stop
                    offset="0%"
                    stopColor="#83B6AE"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="#83B6AE"
                    stopOpacity={0.02}
                  />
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
        </div>
      </CardContent>
    </Card>
  );
}
