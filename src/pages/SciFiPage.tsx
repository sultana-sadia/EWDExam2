import { Alert, Box, CircularProgress, Paper, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { getBooksBySubject } from '../api/openLibraryApi';
import { BookSummary } from '../types/bookTypes';
import BookCard from '../components/BookCard';

const SciFiPage = () => {
  const { data, isLoading, isError, error } = useQuery(
    ['scifi'],
    () => getBooksBySubject('science_fiction')
  );

  const books: BookSummary[] = data?.docs || [];

  if (isLoading) return <CircularProgress />;
  if (isError) return <Alert severity="error">{String(error)}</Alert>;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Science Fiction Books
      </Typography>
      <Box sx={{
        display: 'grid', gap: 2,
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))',
          lg: 'repeat(4, minmax(0, 1fr))',
        }
      }}>
        {books.map((b) => (
          <Box key={b.key} sx={{ minWidth: 0 }}>
            <BookCard book={b} />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default SciFiPage;