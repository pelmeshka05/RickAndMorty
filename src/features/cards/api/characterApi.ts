import { baseApi } from '../../../app/baseApi';
import {
  Dimension,
  Gender,
  LocationType,
  Species,
  Status,
} from '../../../common/enums/enums';
import { Character, CharactersResponse } from './characterApi.types';
import { Episode, EpisodesResponse } from './episodeApi.types';
import { Location, LocationResponse } from './locationApi.types';

export const characterApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCharacters: build.query<
      CharactersResponse,
      {
        search: string;
        species: Species;
        gender: Gender;
        status: Status;
        page: number;
      }
    >({
      query: ({ search, species, gender, status, page }) => {
        const params = new URLSearchParams();

        params.set('page', page.toString());
        if (search) params.set('name', search);
        if (species) params.set('species', species);
        if (status) params.set('status', status);
        if (gender) params.set('gender', gender);

    
        return `character?${params.toString()}`;
      },
    }),
    getCharacter: build.query<Character, { id: number }>({
      query: ({ id }) => `character/${id}`,
    }),
    getCharactersById: build.query<
      Character[] | Character | CharactersResponse,
      { ids: number[] }
    >({
      query: ({ ids }) => {
        return `character/${ids}`;
      },
    }),
    getEpisodes: build.query<
      EpisodesResponse,
      { page: number; search: string }
    >({
      query: ({ page }) => {
        const params = new URLSearchParams({ page: page.toString() });

        return `episode?${params.toString()}`;
      },
    }),
    getEpisode: build.query<Episode, { id: number }>({
      query: ({ id }) => `episode/${id}`,
    }),
    getEpisodesById: build.query<Episode[] | Episode, { ids: number[] }>({
      query: ({ ids }) => {
        return `episode/${ids}`;
      },
    }),
    getLocations: build.query<
      LocationResponse,
      {
        page: number;
        name: string;
        type: LocationType | '';
        dimension: Dimension | '';
      }
    >({
      query: ({ page, name, type, dimension }) => {
        return `location?page=${page}&name=${name}&type=${type}&dimension=${dimension}`;
      },
    }),
    getLocation: build.query<Location, { id: number }>({
      query: ({ id }) => `location/${id}`,
    }),
    getLocationsById: build.query<Location[] | Location, { ids: number[] }>({
      query: ({ ids }) => {
        return `location/${ids}`;
      },
    }),
  }),
});

export const {
  useGetCharactersQuery,
  useGetLocationQuery,
  useGetEpisodesQuery,
  useGetLocationsQuery,
  useLazyGetEpisodesQuery,
  useGetEpisodesByIdQuery,
  useGetLocationsByIdQuery,
  useGetCharactersByIdQuery,
  useGetCharacterQuery,
  useGetEpisodeQuery,
} = characterApi;
