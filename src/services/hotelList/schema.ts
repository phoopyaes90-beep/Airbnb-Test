import { z } from "zod";

const numberFromApi = z.preprocess((val) => {
  if (typeof val === "number") return val;
  if (typeof val === "string" && val.trim() !== "") {
    const parsed = Number(val);
    return Number.isNaN(parsed) ? val : parsed;
  }
  return val;
}, z.number());

export const roomTypeSchema = z
  .object({
    id: z.string(),
    roomName: z.string(),
    bed: numberFromApi,
    guestLimit: numberFromApi,
    roomPrice: numberFromApi,
    hotelId: z.string(),
  })
  .passthrough();

export const hotelSchema = z
  .object({
    id: z.string(),
    thumbnail: z.string().nullable().optional(),
    images: z.array(z.string()).default([]),
    price: numberFromApi,
    location: z.string().nullable().optional(),
    title: z.string(),
    description: z.string().nullable().optional(),
    rating: numberFromApi.nullable().optional(),
    address: z.string().nullable().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
    roomTypes: z.array(roomTypeSchema).default([]),
  })
  .passthrough();

export const hotelsResponseSchema = z.union([
  z.array(hotelSchema),
  z.object({
    data: z.array(hotelSchema),
  }),
]);

export type RoomType = z.infer<typeof roomTypeSchema>;
export type Hotel = z.infer<typeof hotelSchema>;
