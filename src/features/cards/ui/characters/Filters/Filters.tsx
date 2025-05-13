// import { TextField, MenuItem, Grid, InputAdornment } from '@mui/material';
// import SearchIcon from '@mui/icons-material/Search';
// import { useGetCharactersQuery } from '../../../api/characterApi';
// import { useMemo, useState } from 'react';


// export const Filters = () => {
  
//   const { data: characters } = useGetCharactersQuery();
//   const [search, setSearch] = useState('');

//   const filteredCharacters = useMemo(() => {
//     if (!characters?.results) return []
//     return characters.results.filter((char) =>
//       char.name.toLowerCase().includes(search.toLowerCase())
//     )
//   }, [characters, search])

  
//   return (
//     <Grid container spacing={2}>
     
//     </Grid>
//   );
// };
