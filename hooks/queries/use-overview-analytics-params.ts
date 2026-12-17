"use client"

import { useOverviewDate } from "@/providers/overview-date-provider"
import { useSite } from "@/providers/site-provider"
import { useSites } from "./use-sites"
import { useMemo } from "react"
import { getSiteDateRange } from "@/lib/date-utils"

export function useOverciewAnalyticsParams(){
   const {selectedSiteId} = useSite()
   const {selectedDate} = useOverviewDate()
   
   const {data: sites, isLoading, isError} = useSites()
   const selectedSite = sites?.find((site) => site.siteId === selectedSiteId)
   const payload = useMemo(()=>{
    if(!selectedSite || !selectedSiteId){
        return null
    }
    const {fromUtc, toUtc} = getSiteDateRange(selectedDate, selectedSite.timezone)
    return {siteId:selectedSiteId, fromUtc, toUtc}
   }, [selectedSite, selectedSiteId, selectedDate])

   return {payload, selectedSite, isLoading, isError}
}