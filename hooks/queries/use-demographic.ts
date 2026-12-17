"use client";

import { useQuery } from "@tanstack/react-query";

import { getDemographics } from "@/services/analytics.service";
import type { AnalyticsRequest } from "@/types/api.types";

export function useDemographics(payload: AnalyticsRequest) {
  return useQuery({
    queryKey: ["demographics", payload],
    queryFn: () => getDemographics(payload),
    enabled: !!payload.siteId,
    placeholderData: (previousData) => previousData,
  });
}