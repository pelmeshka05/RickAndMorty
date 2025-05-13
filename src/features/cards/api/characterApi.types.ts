import { z } from 'zod';

export const CharacterLocaionSchema = z.object({
  name: z.string(),
  url: z.string().url(),
})

export const CharacterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.enum(['Alive', 'Dead', 'unknown']),
  species: z.string(),
  type: z.string(),
  gender: z.enum(['Male', 'Female', 'Genderless', 'unknown']),
  origin: CharacterLocaionSchema, 
  location:CharacterLocaionSchema,
  image: z.string().url(),
  episode: z.array(z.string().url()),
  url: z.string().url(),
  created: z.string().datetime(),
});


export type Character = z.infer<typeof CharacterSchema>;


export const InfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().url().nullable(),
  prev: z.string().url().nullable(),
});


export type Info = z.infer<typeof InfoSchema>;

export type CharactersResponse = {
  info: Info;
  results: Character[];
};
