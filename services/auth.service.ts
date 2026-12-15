import api from "@/lib/axios";
import { LoginRequest, LoginResponse } from "@/types/api.types";

export async function loginUser(payload: LoginRequest):Promise<LoginResponse>{
    const response = await api.post("/auth/login", payload)
    return response.data
}