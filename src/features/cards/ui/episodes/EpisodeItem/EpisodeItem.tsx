import Card from '@mui/material/Card';
import { Episode } from '../../../api/episodeApi.types';

import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

type Props = {
  episode: Episode;
  
};

export const EpisodeItem = ({ episode }: Props) => {
  return (
    <Card
      sx={{
        height: '100%',
        minHeight: 180,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: 3,
        p: 2,
      }}
    >
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="h6">{episode.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {episode.air_date}
        </Typography>
        <Typography variant="body2" color="text.secondary" fontWeight="bold">
          {episode.episode}
        </Typography>
      </CardContent>
    </Card>
  );
};
