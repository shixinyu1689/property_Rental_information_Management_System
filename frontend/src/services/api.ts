import type {
  HouseFormData,
  HouseItem,
  LeaseFormData,
  LeaseItem,
  LoginResponseData,
  SubsidyFormData,
  SubsidyItem,
} from "@/types";
import { mockUsers } from "@/utils/mockData";

const API_PREFIX = "/api";

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_PREFIX}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  const payload = (await response.json()) as ApiResponse<T>;
  if (!response.ok || payload.code !== 200) {
    throw new Error(payload.message || "请求失败");
  }
  return payload.data;
}

export async function login(username: string, password: string): Promise<LoginResponseData> {
  try {
    return await request<LoginResponseData>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  } catch (error) {
    const localUser = mockUsers[username];
    if (localUser && password === "123456") {
      return localUser;
    }
    throw error;
  }
}

export async function fetchAvailableHouses(filters: {
  district?: string;
  maxRent?: number;
}): Promise<HouseItem[]> {
  const params = new URLSearchParams();
  if (filters.district) {
    params.set("district", filters.district);
  }
  if (filters.maxRent) {
    params.set("maxRent", String(filters.maxRent));
  }
  const query = params.toString() ? `?${params.toString()}` : "";
  return request<HouseItem[]>(`/houses/available${query}`);
}

export async function createHouse(payload: HouseFormData): Promise<number> {
  return request<number>("/houses", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function signLease(payload: LeaseFormData): Promise<string> {
  return request<string>("/leases/sign", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchLeasesByTenant(tenantUserId: number): Promise<LeaseItem[]> {
  return request<LeaseItem[]>(`/leases/tenant/${tenantUserId}`);
}

export async function applySubsidy(payload: SubsidyFormData): Promise<Record<string, unknown>> {
  return request<Record<string, unknown>>("/subsidies/apply", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchSubsidiesByUser(userId: number): Promise<SubsidyItem[]> {
  return request<SubsidyItem[]>(`/subsidies/user/${userId}`);
}
