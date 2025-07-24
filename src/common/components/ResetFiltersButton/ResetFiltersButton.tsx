import { useSearchParams } from 'react-router-dom';
import ClearIcon from '@mui/icons-material/Clear';
import Grid from '@mui/material/Grid';

export const ResetFiltersButton = () => {
  const [, setSearchParams] = useSearchParams();

  const handleReset = () => {
    
    setSearchParams({ page: '1' });
  };

  return (
    <Grid item xs={12} sm={6} md={1}>
    <button style={{outline: "none", textTransform: "none"}} onClick={handleReset}>
      <ClearIcon/>
    </button>
    </Grid>
  );
};
