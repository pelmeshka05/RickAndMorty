import Container from '@mui/material/Container';
import styles from './PageNotFound.module.css';
import { Path } from '../../routing/Routing';
import { ButtonWithoutButton } from '../ButtonWithoutButton/ButtonWithoutButton';

export const PageNotFound = () => (
  <Container
    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
  >
    <h1 className={styles.title}>404</h1>
    <h2 className={styles.subtitle}>PAGE NOT FOUND</h2>
    <ButtonWithoutButton url={Path.Main}>
      Вернуться на главную
    </ButtonWithoutButton>
  </Container>
);
