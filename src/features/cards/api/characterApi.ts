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
        search?: string;
        species?: Species;
        gender?: Gender;
        status?: Status;
        page?: string;
      }
    >({
      query: (paramsObject) => {
        const params = new URLSearchParams();

        if (paramsObject.page) params.set('page', paramsObject.page);
        if (paramsObject.search) params.set('name', paramsObject.search);
        if (paramsObject.species) params.set('species', paramsObject.species);
        if (paramsObject.status) params.set('status', paramsObject.status);
        if (paramsObject.gender) params.set('gender', paramsObject.gender);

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
