import { useEffect, useState } from 'react';
import { Alert, CircularProgress, Paper, Typography, Box } from '@mui/material';
import { getBooksBySubject } from '../api/openLibraryApi';
import { BookSummary } from '../types/bookTypes';
import BookCard from '../components/BookCard';

const SciFiPage = () => {
  const [books, setBooks] = useState<BookSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getBooksBySubject('science_fiction')
      .then((r) => { if (mounted) setBooks(r.docs || []); })
      .catch((e) => { if (mounted) setError(String(e)); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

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