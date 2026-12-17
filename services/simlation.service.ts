
import axios from "axios";
import { getToken } from "@/lib/auth";
import api from "@/lib/axios";

const simulationApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SIMULATION_BASE_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 15000,
});

simulationApi.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export async function startSimulation() {
  try {
    const response = await api.get("/sim/start");
    console.log("Simulation started:", response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Simulation error:", {
        status: error.response?.status,
        data: error.response?.data,
      });
    }
    throw error;
  }
}

export async function stopSimulation() {
  const response = await simulationApi.get(
    "api/sim/stop");
  return response.data;
}
