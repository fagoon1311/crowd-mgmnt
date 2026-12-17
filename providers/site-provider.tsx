"use client"

import { createContext, useContext, useState, type ReactNode } from "react";

interface SiteContextType {
    selectedSiteId:string | null;
    setSelectedSiteId: (siteId:string) => void
}

const SiteContext = createContext<SiteContextType | undefined>(undefined)

export function SiteProvider({children}:{children:ReactNode}){
    const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null)
    return (
        <SiteContext.Provider value={{selectedSiteId, setSelectedSiteId}}>
            {children}
        </SiteContext.Provider>
    )
}

export function useSite() {
  const context = useContext(SiteContext);

  if (!context) {
    throw new Error("useSite must be used within SiteProvider");
  }

  return context;
}