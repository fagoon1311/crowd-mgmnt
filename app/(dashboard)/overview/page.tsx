
import DemographicsChart from "@/components/dashboard/demographic-chart";
import GenderDistribution from "@/components/dashboard/gender-distribution";
import KPICards from "@/components/dashboard/kpi-cards";
import OccupancyChart from "@/components/dashboard/occupancy-chart";
import OverviewHeader from "@/components/dashboard/overview-header";
import SimulationRunner from "@/components/dashboard/simulation-runner";
import { OverviewDateProvider } from "@/providers/overview-date-provider";

export default function OverviewPage() {
  return (
    <OverviewDateProvider>
      <div>
        {/* <SimulationRunner /> */}

        <OverviewHeader />
        <KPICards />
        <OccupancyChart />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <GenderDistribution />
          <DemographicsChart />
        </div>
      </div>
    </OverviewDateProvider>
  );
}
