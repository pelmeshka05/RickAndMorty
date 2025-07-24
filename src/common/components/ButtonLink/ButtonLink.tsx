import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Button from '@mui/material/Button';
import { Link } from 'react-router';

type Props = {
  url: string;
  children?: React.ReactNode;
};

export const ButtonLink = ({ url, children }: Props) => {
  return (
    <Button component={Link} to={url} sx={{ color: '#000', fontWeight: 600 }}>
      {children}
      <ArrowForwardIosIcon fontSize="small" />
    </Button>
  );
};
