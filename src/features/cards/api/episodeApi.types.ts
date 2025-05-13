import { z } from 'zod';
import { Info } from './characterApi.types';

export const episodeSchema = z.object({
  id: z.number(),
  name: z.string(),
  air_date: z.string(),
  episode: z.string(),
  characters: z.array(z.string().url()),
  url: z.string().url(),
  created: z.string().datetime()
});

export type Episode = z.infer<typeof episodeSchema>;

export type EpisodesResponse = {
  info: Info;
  results: Episode[];
};