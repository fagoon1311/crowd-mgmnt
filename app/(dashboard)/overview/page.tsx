import DemographicsChart from "@/components/dashboard/demographic-chart";
import GenderDistribution from "@/components/dashboard/gender-distribution";
import KPICards from "@/components/dashboard/kpi-cards";
import OccupancyChart from "@/components/dashboard/occupancy-chart";
import OverviewHeader from "@/components/dashboard/overview-header";

export default function OverviewPage() {
  return (
    <div>
      <OverviewHeader />
      <KPICards />
      <OccupancyChart />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <GenderDistribution />
        <DemographicsChart />
      </div>
    </div>
  );
}
