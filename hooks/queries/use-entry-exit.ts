"use client"

import { getEntryExit } from "@/services/analytics.service";
import { EntriesRequest } from "@/types/api.types";
import { useQuery } from "@tanstack/react-query";

export function useEntryExit(payload:EntriesRequest){
    return useQuery({
        queryKey:["entry-exit", payload],
        queryFn: ()=>getEntryExit(payload),
        placeholderData: (previousData) => previousData,
        enabled:!!payload.siteId
    })
}

