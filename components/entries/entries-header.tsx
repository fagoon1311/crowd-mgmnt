import { Users } from "lucide-react";

export default function EntriesHeader(){
    return (
        <div className="mb-7 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#202124]">
                    Crowd Entries
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    View and monitor visitor entry and exit records.
                </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2">
                <Users className="h-4 w-4 text-[#075D58]"/>
                <span className="text-sm font-medium text-[#202124]">Visitor Records</span>
            </div>

        </div>
    )
}