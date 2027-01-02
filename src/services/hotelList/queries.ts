import { useQuery } from "@tanstack/react-query";
import authApi from "../api";
import {
  hotelSchema,
  hotelsResponseSchema,
  type Hotel,
} from "./schema";

export const hotelKeys = {
  all: ["hotels"] as const,
  lists: () => [...hotelKeys.all, "list"] as const,
  list: () => [...hotelKeys.lists()] as const,
  details: () => [...hotelKeys.all, "detail"] as const,
  detail: (id: string) => [...hotelKeys.details(), id] as const,
};

export async function fetchHotels(): Promise<Hotel[]> {
  const response = await authApi.get("/hotels");
  const parsed = hotelsResponseSchema.safeParse(response.data);

  if (!parsed.success) {
    throw new Error("Invalid hotels API response format");
  }

  return Array.isArray(parsed.data) ? parsed.data : parsed.data.data;
}

export function useHotelsQuery() {
  return useQuery<Hotel[]>({
    queryKey: hotelKeys.list(),
    queryFn: fetchHotels,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export async function fetchHotelById(id: string): Promise<Hotel> {
  const response = await authApi.get(`/hotels/${encodeURIComponent(id)}`);
  const raw = response.data;
  const candidate =
    raw && typeof raw === "object" && "data" in raw ? raw.data : raw;

  const parsed = hotelSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new Error("Invalid hotel detail API response format");
  }

  return parsed.data;
}

export function useHotelDetailQuery(id: string) {
  return useQuery<Hotel>({
    queryKey: hotelKeys.detail(id),
    queryFn: () => fetchHotelById(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}
