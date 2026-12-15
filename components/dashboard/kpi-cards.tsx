import { Clock3, Footprints, LucideIcon, Users } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface KPI {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

const kpiData: KPI[] = [
  {
    title: "Live Occupancy",
    value: "1248",
    description: "People currently inside",
    icon: Users,
  },
  {
    title: "Today's Footfall",
    value: "3,842",
    description: "Total visitors today",
    icon: Footprints,
  },
  {
    title: "Average Dwell Time",
    value: "24 min",
    description: "Average visitor duration",
    icon: Clock3,
  },
];

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {kpiData.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <Card key={kpi.title} className="border-[#E4E7E9] bg-white shadow-sm">
            <CardContent className="flex items-start justify-between p-5">
              {/* Metric information */}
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

              {/* Icon */}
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
