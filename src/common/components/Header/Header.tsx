import { AppBar, Box, Toolbar, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import logo from '../../images/logo.png';

export const Header = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#fff', boxShadow: 1, width: "100%" }}>
      <Toolbar sx={{ justifyContent: 'space-between',}}>
        {/* Логотип */}
        <Box display="flex" alignItems="center">
          <img src={logo} alt="Logo" style={{ height: 40, marginRight: 10 }} />
        </Box>

        {/* Навигация */}
        <Box display="flex" gap={4}>
          <Button component={Link} to="/" sx={{ color: '#000', fontWeight: 600 }}>
            Characters
          </Button>
          <Button component={Link} to="/locations" sx={{ color: '#000', fontWeight: 600 }}>
            Locations
          </Button>
          <Button component={Link} to="/episodes" sx={{ color: '#000', fontWeight: 600 }}>
            Episodes
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};