import { z } from 'zod';
import { Info } from './characterApi.types';

export const LocationSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string(),
  dimension: z.string(),
  residents: z.array(z.string().url()),
  url: z.string().url(),
  created: z.string().datetime(),
});

export type Location = z.infer<typeof LocationSchema>;

export type LocationResponse = {
  info: Info;
  results: Location[];
};