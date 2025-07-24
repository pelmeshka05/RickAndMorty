import { Navigate, Route, Routes } from 'react-router';
import { Characters } from '../../features/cards/ui/characters/Chatacters';
import { Episodes } from '../../features/cards/ui/episodes/Episodes';
import { Locations } from '../../features/cards/ui/locations/Locations';
import { CharacterProfile } from '../../features/cards/ui/characters/ChatacterItem/CharacterProfile';
import { PageNotFound } from '../components/PageNotFound/PageNotFound';
import { EpisodeProfile } from '../../features/cards/ui/episodes/EpisodeItem/EpisodeProfile';
import { LocationProfile } from '../../features/cards/ui/locations/LocationItem/LocationProfile';

export const Path = {
  Main: '/',
  Characters: '/character',
  CharacterId: "/character/:id",
  Episodes: '/episode',
  EpisodeId: "/episode/:id",
  Locations: '/location',
  LocationId: "/location/:id",
  NotFound: '/*',
  CharacterProfile: '/characterProfile',
} as const;

export const Routing = () => {
  return (
    
      <Routes>
        <Route path={Path.Main} element={<Navigate to={Path.Characters} />} />
        <Route path={Path.CharacterId} element={<CharacterProfile />} />
        <Route path={Path.Characters} element={<Characters />} />
        <Route path={Path.Episodes} element={<Episodes />} />
        <Route path={Path.EpisodeId} element={<EpisodeProfile />} />
        <Route path={Path.Locations} element={<Locations />} />
        <Route path={Path.LocationId} element={<LocationProfile />} />
        <Route path={Path.NotFound} element={<PageNotFound />} />
      </Routes>
    
  );
};
