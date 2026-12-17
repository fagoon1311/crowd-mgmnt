"use client"
import EntriesHeader from "@/components/entries/entries-header";
import EntriesTable from "@/components/entries/entries-table";
import { OverviewDateProvider } from "@/providers/overview-date-provider";
import { useState } from "react";

export default function EntriesPage() {
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  return (
    <div className="space-y-6">
      <OverviewDateProvider>
        <EntriesHeader />
        <EntriesTable pageNumber={pageNumber} pageSize={pageSize} onPageChange={setPageNumber} onPageSizeChange={(size) => {
          setPageSize(size)
          setPageNumber(1)
        }} />
      </OverviewDateProvider>
    </div>
  );
}
