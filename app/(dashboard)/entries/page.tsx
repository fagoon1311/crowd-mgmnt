import EntriesHeader from "@/components/entries/entries-header";
import EntriesTable from "@/components/entries/entries-table";

export default function EntriesPage() {
  return (
    <div className="space-y-6">
        <EntriesHeader/>
        <EntriesTable />
    </div>
  );
}
