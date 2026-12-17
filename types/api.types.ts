export interface LoginRequest{
    email:string,
    password:string
}

export interface LoginResponse{
    token: string
}

export interface AnalyticsRequest{
    siteId: string,
    fromUtc: number,
    toUtc: number
}

export interface EntriesRequest extends AnalyticsRequest{
    pageSize: number;
    pageNumber: number
}

export interface FootfallResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  footfall: number;
}

export interface DwellResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  avgDwellMinutes: number;
  dwellRecords: number;
}

export interface EntryExitRecord {
  personId: string;
  personName: string;
  zoneId: string;
  zoneName: string;
  severity: string;
  entryUtc: number;
  entryLocal: string;
  exitUtc: number;
  exitLocal: string;
  dwellMinutes: number;
}

export interface EntryExitResponse {
  siteId: string;
  totalRecords: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  records: EntryExitRecord[];
}

export interface SiteZone {
  zoneId: string;
  name: string;
  securityLevel: "high" | "medium" | "low";
}

export interface Site {
  siteId: string;
  name: string;
  timezone: string;
  country: string;
  city: string;
  zones: SiteZone[];
}

export type SitesResponse = Site[];


export interface OccupancyBucket {
  utc: number;
  local: string;
  avg: number;
}

export interface OccupancyResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: OccupancyBucket[];
}

export interface DemographicsBucket {
  utc: number;
  local: string;
  male: number;
  female: number;
}

export interface DemographicsResponse {
  siteId: string;
  fromUtc: number;
  toUtc: number;
  timezone: string;
  buckets: DemographicsBucket[];
}