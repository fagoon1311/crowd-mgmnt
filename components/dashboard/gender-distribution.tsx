
"use client";

import { useMemo } from "react";
import {
  Cell,
  Pie,
  ResponsiveContainer,
  Tooltip,
  PieChart,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useLiveOccupancy } from "@/hooks/use-live-occupancy";

const COLORS = {
  male: "#075D58",
  female: "#83B6AE",
};

export default function GenderDistribution() {
  const liveOccupancy = useLiveOccupancy();

  const genderData = useMemo(() => {
    const male = liveOccupancy?.genderCount.male ?? 0;
    const female = liveOccupancy?.genderCount.female ?? 0;

    const total = male + female;

    return [
      {
        name: "Male",
        count: male,
        percentage: total > 0 ? (male / total) * 100 : 0,
        color: COLORS.male,
      },
      {
        name: "Female",
        count: female,
        percentage: total > 0 ? (female / total) * 100 : 0,
        color: COLORS.female,
      },
    ];
  }, [liveOccupancy]);

  const totalVisitors = genderData.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  return (
    <Card className="border-[#E4E7E9] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-[#202124]">
          Gender Distribution
        </CardTitle>

        <CardDescription>
          Visitor distribution by gender
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="relative h-65">
          {totalVisitors === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Waiting for gender data...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  stroke="none"
                >
                  {genderData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value, name) => [
                    `${value} visitors`,
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex justify-center gap-8">
          {genderData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-sm text-muted-foreground">
                {item.name}
              </span>

              <span className="text-sm font-semibold text-[#202124]">
                {item.percentage.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
