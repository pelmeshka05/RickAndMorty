import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDebounce } from 'use-debounce';

type Props = {
  // value: string;
  placeholder: string;
  // setterEpisode?: any;
  // debouncedValue: string;
  // setSearchParams: (
  //   nextInit: URLSearchParams | ((prev: URLSearchParams) => URLSearchParams),
  // ) => void;
  // setInputValue: any;
};

export const SearchByName = ({ placeholder }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(
    searchParams.get('search') || '',
  );

  const [debouncedValue] = useDebounce(inputValue, 500);

  // useEffect(() => {
  //   setSearchParams((prev) => {
  //     const newParams = new URLSearchParams(prev);
  //     if (inputValue) {
  //       newParams.set('search', debouncedValue);
  //     } else {
  //       newParams.delete('search');
  //     }

  //     newParams.set('page', '1');
  //     return newParams;
  //   });
  // }, [debouncedValue]);
  useEffect(() => {
  setSearchParams((prev) => {
    const newParams = new URLSearchParams(prev.toString());

    if (debouncedValue) {
      newParams.set('search', debouncedValue);
    } else {
      newParams.delete('search');
    }

    newParams.set('page', '1'); // сброс страницы при новом поиске
    return newParams;
  });
}, [debouncedValue]);

  return (
    <>
      <TextField
        fullWidth
        variant="outlined"
        placeholder={placeholder}
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
    </>
  );
};
