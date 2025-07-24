import Button from '@mui/material/Button';
import { useNavigate } from 'react-router';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export const ButtonBack = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', justifyContent: 'start' }}>
      <Button
        onClick={() => navigate(-1)}
        sx={{
          color: '#000',
          fontWeight: 600,
          '&:focus': {
            outline: 'none',
          },
          '&:focus-visible': {
            outline: 'none',
          },
        }}
      >
        <ArrowBackIcon fontSize="small" />
        GO BACK
      </Button>
    </div>
  );
};
