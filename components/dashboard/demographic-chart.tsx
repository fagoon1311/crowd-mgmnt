
"use client";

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

const demographicsData = [
  { time: "9 AM", male: 65, female: 55 },
  { time: "10 AM", male: 120, female: 95 },
  { time: "11 AM", male: 180, female: 145 },
  { time: "12 PM", male: 240, female: 210 },
  { time: "1 PM", male: 220, female: 190 },
  { time: "2 PM", male: 280, female: 235 },
  { time: "3 PM", male: 340, female: 290 },
  { time: "4 PM", male: 310, female: 270 },
  { time: "5 PM", male: 390, female: 330 },
  { time: "6 PM", male: 450, female: 380 },
  { time: "7 PM", male: 490, female: 420 },
];

export default function DemographicsChart() {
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
