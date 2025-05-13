import { Character } from '../../../api/characterApi.types';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

type Props = {
  character: Character;
};

export const CharacterItem = ({ character }: Props) => {
  
  return (
    <Card sx={{ maxWidth: 300, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={character.image}
        alt={character.name}
      />
      <CardContent>
        <Typography variant="h6">{character.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {character.species}
        </Typography>
      </CardContent>
    </Card>
  );
};
