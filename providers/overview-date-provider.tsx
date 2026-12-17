"use client"

import { createContext, ReactNode, useContext, useState } from "react";

interface OverviewDateContextType{
    selectedDate:Date;
    setSelectedDate: (date: Date) => void
}

const OverviewDateContext = createContext<OverviewDateContextType | undefined>(undefined)

export function OverviewDateProvider({children}:{children:ReactNode}){
    const [selectedDate, setSelectedDate] = useState<Date>(()=>new Date())
    return (
        <OverviewDateContext.Provider value={{selectedDate, setSelectedDate}}>
            {children}
        </OverviewDateContext.Provider>
    )
}

export function useOverviewDate() {
  const context = useContext(OverviewDateContext);

  if (!context) {
    throw new Error(
      "useOverviewDate must be used within OverviewDateProvider"
    );
  }

  return context;
}