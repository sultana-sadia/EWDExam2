import { useState } from 'react';
import { Paper, TextField, Typography } from '@mui/material';
import BookList from '../components/BookList';

const HomePage = () => {
  const [filter, setFilter] = useState('');

  return (
    <>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Open Library Books
        </Typography>
        <Typography variant="body1">
          A small live search demonstration using the Open Library Search API.
        </Typography>
      </Paper>

      <Paper sx={{ p: 2, mt: 2 }}>
        <TextField
          fullWidth
          label="Filter by title"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </Paper>

      <BookList query="javascript" filter={filter} />
    </>
  );
};

export default HomePage;
