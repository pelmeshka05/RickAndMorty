import { Route, Routes } from 'react-router';
import { Characters } from '../../features/cards/ui/characters/Chatacters';
import { Episodes } from '../../features/cards/ui/episodes/Episodes';
import { Locations } from '../../features/cards/ui/locations/Locations';



export const Path = {
  Characters: '/',
  Episodes: '/episodes',
  Locations: '/locations',
  NotFound: '/*',
} as const;

export const Routing = () => {
  return (
    <>
        <Routes>
          <Route path={Path.Characters} element={<Characters/>} />
          <Route path={Path.Episodes} element={<Episodes/>} />
          <Route path={Path.Locations} element={<Locations/>} />
          {/* <Route path={Path.NotFound} element={<PageNotFound />} /> */}
        </Routes>
      
    </>
  );
};
