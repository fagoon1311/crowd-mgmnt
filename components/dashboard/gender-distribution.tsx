"use client";

import { Cell, Pie, ResponsiveContainer, Tooltip, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";


const genderData = [
  { name: "Male", value: 58, color: "#075D58" },
  { name: "Female", value: 42, color: "#83B66AE" },
];

export default function GenderDistribution() {
  return (
    <Card className="border-[#E4E7E9] bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-[#202124]">
          Gender Distribution
        </CardTitle>
        <CardDescription>Visitor distribution by gender</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative h-65">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={genderData}
                dataKey="value"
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
              <Tooltip formatter={(value) => [`${value}%, "Visitors"`]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-8">
          {genderData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="text-sm text-muted-foreground">{item.name}</span>

              <span className="text-sm font-semibold text-[#202124]">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
