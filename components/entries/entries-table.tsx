"use client";

import { useEntries } from "@/hooks/use-entries";
import { Card } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { AvatarFallback, Avatar } from "../ui/avatar";

interface EntriesTableProps {
  pageNumber: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export default function EntriesTable({
  pageNumber,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: EntriesTableProps) {
  const { data, isLoading, isError } = useEntries({
    pageNumber,
    pageSize,
  });

  if (isLoading) {
    return (
      <Card className="p-6 text-center text-sm text-muted-foreground">
        Loading entries...
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6 text-center text-sm text-red-500">
        Failed to load entries. Please try again.
      </Card>
    );
  }

  if (!data?.records.length) {
    return (
      <Card className="p-6 text-center text-sm text-muted-foreground">
        No entries found for the selected date.
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#F8FAFA] hover:bg-[#F8FAFA]">
            <TableHead className="h-12 pl-6">Visitor Name</TableHead>
            <TableHead>Zone</TableHead>
            <TableHead>Entry Time</TableHead>
            <TableHead>Exit Time</TableHead>
            <TableHead>Dwell Time</TableHead>
            <TableHead className="pr-6">Severity</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.records.map((visitor: any) => {
            const initials = visitor.personName
              .split(" ")
              .map((part: any) => part[0])
              .join("");

            return (
              <TableRow key={visitor.personId} className="h-17">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-[#E8F1EF] text-xs font-semibold text-[#075D58]">
                        {initials}
                      </AvatarFallback>
                    </Avatar>

                    <span className="font-medium text-[#202124]">
                      {visitor.personName}
                    </span>
                  </div>
                </TableCell>

                <TableCell className="text-sm text-[#555]">
                  {visitor.zoneName}
                </TableCell>

                <TableCell className="text-sm text-[#555]">
                  {visitor.entryLocal}
                </TableCell>

                <TableCell className="text-sm text-[#555]">
                  {visitor.exitLocal || "--"}
                </TableCell>

                <TableCell className="text-sm font-medium text-[#202124]">
                  {visitor.dwellMinutes} min
                </TableCell>

                <TableCell className="pr-6 text-sm text-[#555]">
                  {visitor.severity}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <div className="flex flex-col gap-4 border-t px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-muted-foreground">
          Showing{" "}
          {data.totalRecords === 0 ? 0 : (pageNumber - 1) * pageSize + 1}
          {" - "}
          {Math.min(pageNumber * pageSize, data.totalRecords)}
          {" of "}
          {data.totalRecords} records
        </div>

        <div className="flex items-center gap-3">
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-9 rounded-md border bg-white px-3 text-sm"
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
            <option value={100}>100 / page</option>
          </select>

          <button
            disabled={pageNumber <= 1}
            onClick={() => onPageChange(pageNumber - 1)}
            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm font-medium">
            {pageNumber} / {data.totalPages}
          </span>

          <button
            disabled={pageNumber >= data.totalPages}
            onClick={() => onPageChange(pageNumber + 1)}
            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </Card>
  );
}
