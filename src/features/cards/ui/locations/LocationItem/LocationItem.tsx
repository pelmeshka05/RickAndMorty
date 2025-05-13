import Card from "@mui/material/Card";
import { Location } from "../../../api/locationApi.types";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

type Props = {
  location: Location;
};

export const LocationItem = ({location}: Props) =>{
    return(
        <>
        <Card
      sx={{
        height: '100%',           // растягивает карточку на всю высоту родителя
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: 3,
        p: 2,
      }}
    >
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="h6">{location.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {location.type}
        </Typography>
      </CardContent>
    </Card>
        </>
    );
}