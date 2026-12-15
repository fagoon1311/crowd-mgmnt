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

interface Visitor {
  id: number;
  name: string;
  gender: "Male" | "Female";
  entryTime: string;
  exitTime: string;
  dwellTime: string;
}

const visitors: Visitor[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    gender: "Male",
    entryTime: "09:15 AM",
    exitTime: "10:42 AM",
    dwellTime: "1h 27m",
  },
  {
    id: 2,
    name: "Priya Verma",
    gender: "Female",
    entryTime: "09:32 AM",
    exitTime: "11:05 AM",
    dwellTime: "1h 33m",
  },
  {
    id: 3,
    name: "Amit Kumar",
    gender: "Male",
    entryTime: "10:05 AM",
    exitTime: "12:20 PM",
    dwellTime: "2h 15m",
  },
  {
    id: 4,
    name: "Neha Singh",
    gender: "Female",
    entryTime: "10:18 AM",
    exitTime: "11:45 AM",
    dwellTime: "1h 27m",
  },
  {
    id: 5,
    name: "Arjun Mehta",
    gender: "Male",
    entryTime: "11:10 AM",
    exitTime: "01:30 PM",
    dwellTime: "2h 20m",
  },
  {
    id: 6,
    name: "Ananya Gupta",
    gender: "Female",
    entryTime: "11:35 AM",
    exitTime: "01:15 PM",
    dwellTime: "1h 40m",
  },
  {
    id: 7,
    name: "Vikram Patel",
    gender: "Male",
    entryTime: "12:05 PM",
    exitTime: "02:10 PM",
    dwellTime: "2h 05m",
  },
  {
    id: 8,
    name: "Sneha Kapoor",
    gender: "Female",
    entryTime: "12:30 PM",
    exitTime: "02:00 PM",
    dwellTime: "1h 30m",
  },
];

export default function EntriesTable() {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow className="bg-[#F8FAFA] hover:bg-[#F8FAFA]">
            <TableHead className="h-12 pl-6">Visitor Name</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Entry Time</TableHead>
            <TableHead>Exit Time</TableHead>
            <TableHead className="pr-6">Dwell Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visitors.map((visitor) => {
            const initals = visitor.name
              .split(" ")
              .map((part) => part[0])
              .join("");
            return (
              <TableRow key={visitor.id} className="h-17">
                <TableCell className="pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-[#E8F1EF] text-xs font-semibold text-[#075D58]">
                        {initals}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-[$202124]">
                      {visitor.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-[#555]">
                  {visitor.gender}
                </TableCell>

                <TableCell className="text-sm text-[#555]">
                  {visitor.entryTime}
                </TableCell>

                <TableCell className="text-sm text-[#555]">
                  {visitor.exitTime}
                </TableCell>

                <TableCell className="pr-6 text-sm font-medium text-[#202124]">
                  {visitor.dwellTime}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Card>
  );
}
