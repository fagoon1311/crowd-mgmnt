"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { CalendarDays, ChevronDown } from "lucide-react";
import { Calendar } from "../ui/calendar";
import { useOverviewDate } from "@/providers/overview-date-provider";

export default function OverviewHeader() {
  const { selectedDate, setSelectedDate } = useOverviewDate();

  const isToday = selectedDate?.toDateString() === new Date().toDateString();
  const dataLabel = isToday
    ? "Today"
    : selectedDate?.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#202124]">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor live crowd activity and occupancy across your site.
        </p>
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-fit justify-between gap-3 border-[#E4E7E9] bg-white"
          >
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#075D58]" />
              {dataLabel}
            </span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              if (date) setSelectedDate(date);
            }}
            disabled={{ after: new Date() }}
            autoFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
