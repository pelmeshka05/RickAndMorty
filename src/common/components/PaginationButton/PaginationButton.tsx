import { useSearchParams } from 'react-router';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

type Props = {
  direction: 'NEXT' | 'PREV';
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
};

export const PaginationButton = ({
  direction,
  hasNextPage,
  hasPrevPage,
}: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page') || '1', 10);

  const goToPage = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
  };

  return (
    <>
      {direction === 'NEXT' ? (
        <div
          style={{
            position: 'fixed',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 1000,
          }}
        >
          <button
            style={{ textTransform: 'none', outline: 'none' }}
            onClick={() => goToPage(page + 1)}
            disabled={!hasNextPage}
          >
            <ArrowForwardIosIcon />
          </button>
        </div>
      ) : (
        <div
          style={{
            position: 'fixed',
            left: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 1000,
          }}
        >
          <button
            style={{ textTransform: 'none', outline: 'none' }}
            onClick={() => goToPage(page - 1)}
            disabled={!hasPrevPage || page <= 1}
          >
            <ArrowBackIosNewIcon />
          </button>
        </div>
      )}
    </>
  );
};
