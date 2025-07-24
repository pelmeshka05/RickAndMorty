import { AppBar, Box, Toolbar } from '@mui/material';
import logo from '../../images/logo.png';
import { Path } from '../../routing/Routing';
import { ButtonWithoutButton } from '../ButtonWithoutButton/ButtonWithoutButton';

export const Header = () => {
  return (
    <AppBar
      position="fixed"
      sx={{ backgroundColor: '#fff', boxShadow: 1, width: '100%' }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Логотип */}
        <Box display="flex" alignItems="center">
          <ButtonWithoutButton url={Path.Characters}>
            <img
              src={logo}
              alt="Logo"
              style={{ height: 40, marginRight: 10 }}
            />
          </ButtonWithoutButton>
        </Box>

        {/* Навигация */}
        <Box display="flex" gap={4}>
          <ButtonWithoutButton url={Path.Characters}>
            <h3 style={{fontWeight: 500, textTransform: "uppercase"}}>Characters</h3>
          </ButtonWithoutButton>
          <ButtonWithoutButton url={Path.Locations}>
            <h3 style={{fontWeight: 500, textTransform: "uppercase"}}>Locations</h3>
          </ButtonWithoutButton>
          <ButtonWithoutButton url={Path.Episodes}>
            <h3 style={{fontWeight: 500, textTransform: "uppercase"}}>Episodes</h3>
          </ButtonWithoutButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
