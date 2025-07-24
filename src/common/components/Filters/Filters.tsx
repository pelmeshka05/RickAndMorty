import TextField from '@mui/material/TextField';
import {
  Dimension,
  Gender,
  LocationType,
  Species,
  Status,
} from '../../enums/enums';
import { ChangeEvent } from 'react';
import { Grid, MenuItem } from '@mui/material';

type FilterType = 'species' | 'gender' | 'status' | 'type' | 'dimension';

type Option = {
  label: string;
  value: string;
};

type Props = {
  value: Species | Gender | Status | LocationType | Dimension;
  label: string;
  options: Option[];
  paramKey: FilterType;
  setSearchParams: (
    nextInit: URLSearchParams | ((prev: URLSearchParams) => URLSearchParams),
  ) => void;
};

export const Filters = ({
  value,
  options,
  label,
  paramKey,
  setSearchParams,
}: Props) => {
  const handleFilterChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedValue = e.target.value;

    // setSearchParams((prev) => {
    //   const newParams = new URLSearchParams(prev);

    //   if (selectedValue && selectedValue !== 'all') {
    //     newParams.set(paramKey, selectedValue);
    //   } else {
    //     newParams.delete(paramKey);
    //   }

    //   newParams.set('page', '1'); // сброс страницы

    //   return newParams;
    // });
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev.toString());

      if (selectedValue && selectedValue !== 'all') {
        newParams.set(paramKey, selectedValue);
      } else {
        newParams.delete(paramKey);
      }

      newParams.set('page', '1'); // сброс страницы при смене фильтра

      return newParams;
    });
  };

  return (
    <Grid item xs={12} sm={6} md={3}>
      <TextField
        fullWidth
        select
        label={label}
        variant="outlined"
        value={value}
        onChange={handleFilterChange}
        SelectProps={{
          MenuProps: {
            PaperProps: {
              style: {
                maxHeight: 200,
                overflowY: 'scroll',
                // 👇 Обход тайпчека через type assertion
                ...({
                  '&::-webkit-scrollbar': {
                    width: '8px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    backgroundColor: '#888',
                  },
                  '&::-webkit-scrollbar-track': {
                    backgroundColor: '#f1f1f1',
                  },
                } as any),
              },
            },
          },
        }}
      >
        {options.map((el) => (
          <MenuItem key={el.value} value={el.value}>
            {el.label}
          </MenuItem>
        ))}
      </TextField>
    </Grid>
  );
};
