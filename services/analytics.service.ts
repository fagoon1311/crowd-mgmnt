import api from "@/lib/axios";
import {
  AnalyticsRequest,
  DemographicsResponse,
  DwellResponse,
  EntriesRequest,
  EntryExitResponse,
  FootfallResponse,
  OccupancyResponse,
  SitesResponse,
} from "@/types/api.types";

export async function getFootfall(
  payload: AnalyticsRequest,
): Promise<FootfallResponse> {
  const response = await api.post<FootfallResponse>(
    "/analytics/footfall",
    payload,
  );

  return response.data;
}

export async function getDwell(
  payload: AnalyticsRequest,
): Promise<DwellResponse> {
  const response = await api.post<DwellResponse>("/analytics/dwell", payload);
  return response.data
}


export async function getEntryExit(
  payload: EntriesRequest
): Promise<EntryExitResponse> {
  const response = await api.post<EntryExitResponse>(
    "/analytics/entry-exit",
    payload
  );

  return response.data;
}

export async function getSites(): Promise<SitesResponse>{
    const response = await api.get<SitesResponse>("/sites")
    return response.data
}

export async function getOccupancy(
  payload: AnalyticsRequest
): Promise<OccupancyResponse> {
  const response = await api.post<OccupancyResponse>(
    "/analytics/occupancy",
    payload
  );

  return response.data;
}

export async function getDemographics(
  payload: AnalyticsRequest
): Promise<DemographicsResponse> {
  const response = await api.post<DemographicsResponse>(
    "/analytics/demographics",
    payload
  );

  return response.data;
}

