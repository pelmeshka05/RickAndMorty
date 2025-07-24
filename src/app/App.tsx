import { Header } from '../common/components/Header/Header';
import { Routing } from '../common/routing/Routing';
import './App.css';
import { CssBaseline } from '@mui/material';

function App() {

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <CssBaseline />
      <Header />
      <div
        style={{ maxWidth: '1280px', marginTop: '70px', marginBottom: '50px' }}
      >
        <Routing />
      </div>
    </div>
  );
}

export default App;
