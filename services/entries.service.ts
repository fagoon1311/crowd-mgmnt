import api from "@/lib/axios";
import { EntriesRequest } from "@/types/api.types";

export async function getEntries(payload: EntriesRequest){
    const {data} = await api.post("/analytics/entry-exit", payload)
    return data
}