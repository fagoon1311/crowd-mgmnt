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

