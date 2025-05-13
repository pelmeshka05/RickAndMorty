// import { useLocation, useNavigate } from 'react-router';
// import { GenderType, SpeciesType, StatusType } from '../types/types';
// import queryString from 'query-string';
// import omit from 'lodash/omit';
// import { useCallback, useMemo } from 'react';

// export type Filter = {
//   name?: string;
//   species?: SpeciesType;
//   status?: StatusType;
//   gender?: GenderType;
// };

// const getQueryStringFromObject = (filter: Filter) => {
//   return queryString.stringify(filter);
// };

// const getObjectFromQueryString = (search: string): Filter => {
//   return queryString.parse(search) as Filter;  // Уточняем тип
// };

// type useFilterQueryTypes<T> = [
//   T,
//   (fieldName: string) => (value: string) => void,
//   (fieldName: string) => () => void
// ];

// export function useFilterQuery<T extends object>(
//   getFilterQuery?: (query: string) => T,
//   getSearchQuery?: (filter: T) => string
// ): useFilterQueryTypes<T> {
//   const { search } = useLocation();
//   const navigate = useNavigate();

//   const filter = useMemo(() =>
//     // используем функцию переданную через параметры или дефолтную
//     (getFilterQuery ? getFilterQuery(search) : getObjectFromQueryString(search) as T),
//     [search, getFilterQuery]
//   );

//   const setSearchQuery = useCallback((filter: T) => {
//     // используем функцию переданную через параметр или дефолтную
//     const search = getSearchQuery
//       ? getSearchQuery(filter)
//       : getQueryStringFromObject(filter).toString();

//     navigate({ search }, { replace: true });
//   },
//     [navigate, getSearchQuery]
//   );

//   const сhangeFilter = useCallback((fieldName: string) => (value: string) => {
//     const newFilter = { ...filter, [fieldName]: value } as T;
//     setSearchQuery(newFilter);
//   },
//     [filter, setSearchQuery]
//   );

//   const сlearFilter = useCallback((fieldName: string) => () => {
//     const newFilter = omit(filter, fieldName) as T;

//     setSearchQuery(newFilter);
//   },
//     [filter, setSearchQuery]
//   );

//   // возвращаем сам фильтр и две функции для его изменения
//   return [filter, сhangeFilter, сlearFilter];
// }
