import { baseApi } from '../../../app/baseApi';
import { Dimension, Gender, LocationType, Species, Status } from '../../../common/enums/enums';
import { CharactersResponse } from './characterApi.types';
import { EpisodesResponse } from './episodeApi.types';
import { LocationResponse } from './locationApi.types';

export const characterApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCharacters: build.query<
      CharactersResponse,
      {
        search?: string;
        species?: Species;
        gender?: Gender;
        status?: Status;
        page?: number;
      }
    >({
      query: ({ search, species, gender, status, page }) => {
        return `character?page=${page}&name=${search}&gender=${gender}&status=${status}&species=${species}`;
      },
    }),
    getEpisodes: build.query<
      EpisodesResponse,
      { page: number; search: string;}
    >({
      query: ({ page, search }) => {
        const trimmedSearch = search.trim().toLowerCase();
        const isEpisode = /S?\d{0,2}E?\d{0,2}/i.test(trimmedSearch);
        const params = new URLSearchParams();
        params.append('page', page.toString());
        if (search) {
          params.append(isEpisode ? 'episode' : 'name', trimmedSearch);
        }
        return `episode?${params.toString()}`;
      },
    }),
    getLocations: build.query<LocationResponse, {page: number, name: string, type: LocationType | "", dimension: Dimension | ""}>({
      query:({page, name, type, dimension}) => {
        return `location?page=${page}&name=${name}&type=${type}&dimension=${dimension}`
      }
    })
  }),
});

export const { useGetCharactersQuery, useGetEpisodesQuery, useGetLocationsQuery } = characterApi;
