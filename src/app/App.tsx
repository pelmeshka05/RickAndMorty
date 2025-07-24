import { Header } from '../common/components/Header/Header';
import { Routing } from '../common/routing/Routing';
import { ArrowLeft, ArrowRight } from '@mui/icons-material';
import './App.css';
import { useSearchParams } from 'react-router-dom';
import { useGetCharactersQuery } from '../features/cards/api/characterApi';
import { Gender, Species, Status } from '../common/enums/enums';
import { Button, CssBaseline } from '@mui/material';
import { NextPageButton } from '../common/components/NavigationButtons/NextPageButton/NextPageButton';

function App() {
  const [searchParams, setSearchParams] = useSearchParams();

  const species = (searchParams.get('species') as Species) || Species.All;
  const gender = (searchParams.get('gender') as Gender) || Gender.All;
  const status = (searchParams.get('status') as Status) || Status.All;
  const search = (searchParams.get('search') as string) || '';
  const page = Number(searchParams.get('page')) || 1;

  const { data: characters } = useGetCharactersQuery({
    search,
    species,
    gender,
    status,
    page,
  });

  const currentPage = Number(searchParams.get('page') || '1');

  const isFirstPage = Number(currentPage) <= 1;
  const isLastPage = Number(currentPage) >= (characters?.info.pages || 1);

  const handlePageChange = (direction: 'left' | 'right') => {

    window.scrollTo(0, 0);
    const currentPage = Number(searchParams.get('page') || '1');
    const nextPage = direction === 'left' ? currentPage - 1 : currentPage + 1;

    if (nextPage < 1) return;

    const newParams = new URLSearchParams(searchParams.toString());
  newParams.set('page', nextPage.toString());

  setSearchParams(newParams);


  };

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
        <button
          className="side-arrow left-arrow"
          onClick={() => handlePageChange('left')}
          disabled={isFirstPage}
        >
          <ArrowLeft />
        </button>
        {/* <NextPageButton/> */}
        <button
          className="side-arrow right-arrow"
          onClick={() => handlePageChange('right')}
          disabled={isLastPage}
        >
          <ArrowRight />
        </button>

        <Routing />
      </div>
    </div>
  );
}

export default App;
