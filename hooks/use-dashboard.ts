import { useQuery } from "@tanstack/react-query";
import { getDemographics, getOccupancy } from "@/services/analytics.service";
import { AnalyticsRequest } from "@/types/api.types";

import { getFootfall, getDwell } from "@/services/analytics.service";
import { useOverciewAnalyticsParams } from "./queries/use-overview-analytics-params";

export function useFootfall() {
  const { payload } = useOverciewAnalyticsParams();

  return useQuery({
    queryKey: ["analytics", "footfall", payload],
    queryFn: () => getFootfall(payload!),
    enabled: Boolean(payload),
  });
}

export function useDwell() {
  const { payload } = useOverciewAnalyticsParams();

  return useQuery({
    queryKey: ["analytics", "dwell", payload],
    queryFn: () => getDwell(payload!),
    enabled: Boolean(payload),
  });
}


export function useOccupancy() {
  const { payload } = useOverciewAnalyticsParams();

  return useQuery({
    queryKey: ["analytics", "occupancy", payload],
    queryFn: () => getOccupancy(payload!),
    enabled: Boolean(payload),
    placeholderData: (previousData) => previousData,
  });
}


export function useDemographics() {
  const { payload } = useOverciewAnalyticsParams();

  return useQuery({
    queryKey: ["analytics", "demographics", payload],
    queryFn: () => getDemographics(payload!),
    enabled: Boolean(payload),
    placeholderData: (previousData) => previousData,
  });
}
