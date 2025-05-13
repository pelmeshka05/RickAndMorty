import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import { ChangeEvent } from 'react';

type Props = {
  value: string;
  setterName: any;
  placeholder: string;
  setterEpisode?: any
};

export const SearchByName = ({ value, setterName, placeholder }: Props) => {

  const handleFilterChange = <T extends string>(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setter: React.Dispatch<React.SetStateAction<T>>,
  ) => {
    const value = e.target.value as T
    setter(value);
  };
  return (
    <>
      <TextField
        fullWidth
        variant="outlined"
        placeholder={placeholder}
        onChange={(e) => handleFilterChange(e, setterName)}
        value={value}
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
