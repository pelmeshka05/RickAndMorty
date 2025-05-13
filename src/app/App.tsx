import CssBaseline from '@mui/material/CssBaseline';
import { Header } from '../common/components/Header/Header';
import { Routing } from '../common/routing/Routing';
import { ArrowLeft, ArrowRight } from '@mui/icons-material';
import './App.css';
import { useNavigate } from 'react-router-dom';



function App() {
  const navigate = useNavigate();
  

  const handlePageChange = (direction: 'left' | 'right') => {
    const currentPage =
      new URLSearchParams(window.location.search).get('page') || '1';
    const cPage = currentPage ? Number(currentPage) : 1;

    const nextPage = direction === 'left' ? cPage - 1 : cPage + 1;

    if (nextPage < 1) return;

    navigate(`?page=${nextPage}`);
  };

  return (
    <div>
      <CssBaseline />
      <Header />
      <div
        className="side-arrow left-arrow"
        onClick={() => handlePageChange('left')}
      >
        <ArrowLeft />
      </div>
      <div
        className="side-arrow right-arrow"
        
        onClick={() => handlePageChange('right')}
      >
        <ArrowRight />
      </div>
      
      <Routing />
    </div>
  );
}

export default App;
