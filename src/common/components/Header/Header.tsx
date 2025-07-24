import { AppBar, Box, Toolbar } from '@mui/material';
import logo from '../../images/logo.png';
import { Path } from '../../routing/Routing';
import { ButtonWithoutButton } from '../ButtonWithoutButton/ButtonWithoutButton';
import { NavigationLink } from './NavigationLink/NavigationLink';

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
          <NavigationLink url={Path.Characters} title={'Characters'} />
          <NavigationLink url={Path.Locations} title={'Locations'} />
          <NavigationLink url={Path.Episodes} title={'Episodes'} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
