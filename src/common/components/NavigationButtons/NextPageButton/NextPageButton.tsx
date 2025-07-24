import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link, useSearchParams } from 'react-router-dom';

export const NextPageButton = () => {
  const [searchParams] = useSearchParams();

  const currentPage = Number(searchParams.get('page')) || 1;
  const nextPage = currentPage + 1;


  const newParams = new URLSearchParams(searchParams.toString());
  newParams.set('page', nextPage.toString());

  return (
    <Button
      component={Link}
      to={`?${newParams.toString()}`}
      variant="contained"
      endIcon={<ArrowForwardIcon />}
      sx={{ mt: 2 }}
    >
      Следующая страница
    </Button>
  );
};
