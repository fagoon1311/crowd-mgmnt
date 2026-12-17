"use client"

import { getSites } from "@/services/analytics.service"
import { useQueries, useQuery } from "@tanstack/react-query"

export function useSites(){
    return useQuery({
        queryKey: ["sites"],
        queryFn: getSites,
        staleTime:5 * 60*1000
    })
}