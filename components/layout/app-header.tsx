"use client";
import { Bell, ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useEffect } from "react";
import { useSite } from "@/providers/site-provider";
import { useSites } from "@/hooks/queries/use-sites";

export default function AppHeader() {
  const { data: sites, isLoading, isError } = useSites();

  const { selectedSiteId, setSelectedSiteId } = useSite();

  // Automatically select the first available site.
  useEffect(() => {
    if (sites?.length && !selectedSiteId) {
      setSelectedSiteId(sites[0].siteId);
    }
  }, [sites, selectedSiteId, setSelectedSiteId]);

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-6 md:px-7">
      <div>
        <p className="text-sm font-semibold text-[#202124]">Crowd Solution</p>
        <p className="text-xs text-muted-foreground">
          Crowd Management Platform
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden sm:block">
          <Select
            value={selectedSiteId ?? ""}
            onValueChange={setSelectedSiteId}
            disabled={isLoading || isError || !sites?.length}
          >
            <SelectTrigger className="w-42.5 border-0 shadow-none focus:ring-0">
              <SelectValue
                placeholder={
                  isLoading
                    ? "Loading sites..."
                    : isError
                      ? "Failed to load"
                      : "Select site"
                }
              />
            </SelectTrigger>

            <SelectContent>
              {sites?.map((site: any) => (
                <SelectItem key={site.siteId} value={site.siteId}>
                  {site.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <button
          className="hidden items-center gap-2 text-sm text-[#444] sm:flex"
          aria-label="Select Language"
        >
          <span>EN</span>
          <ChevronDown className="h-4 w-4" />
        </button>

        <button
          aria-label="Notifications"
          className="relative rounded-full p-2 text-[#555] transition-colors hover:bg-gray-100"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 border-l pl-4">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#E8F1EF] text-sm font-semibold text-[#075D58]">
              AD
            </AvatarFallback>
          </Avatar>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-[#202124]">Admin</p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
