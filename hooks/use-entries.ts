import { useQuery } from "@tanstack/react-query";
import { useOverciewAnalyticsParams } from "./queries/use-overview-analytics-params"
import { getEntries } from "@/services/entries.service";

interface UseEntriesParams{
    pageNumber: number,
    pageSize:number
}

export function useEntries({pageNumber, pageSize}: UseEntriesParams){
    const {payload} = useOverciewAnalyticsParams()
    const requestPayload = payload
    ? {
        ...payload,
        pageNumber,
        pageSize,
      }
    : null;
      return useQuery({
    queryKey: ["entries", requestPayload],
    queryFn: () => getEntries(requestPayload!),
    enabled: Boolean(requestPayload),
    placeholderData: (previousData) => previousData,
  });
}

