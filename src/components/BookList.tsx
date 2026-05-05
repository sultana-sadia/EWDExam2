import { useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Paper } from '@mui/material';
import { searchBooks } from '../api/openLibraryApi';
import { BookSummary } from '../types/bookTypes';
import BookCard from './BookCard';

type Props = {
  query?: string;
  page?: number;
  limit?: number;
  filter?: string;
};

const BookList = ({ query = 'javascript', page = 1, limit = 20, filter = '' }: Props) => {
  const [books, setBooks] = useState<BookSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    searchBooks(query, page, limit)
      .then((r) => { if (mounted) setBooks(r.docs || []); })
      .catch((e) => { if (mounted) setError(String(e)); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [query, page, limit]);

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Paper sx={{ p: 2 }}>
      <Box sx={{
        display: 'grid', gap: 2,
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))',
          lg: 'repeat(4, minmax(0, 1fr))',
        }
      }}>
        {filteredBooks.map((b) => (
          <Box key={b.key} sx={{ minWidth: 0 }}>
            <BookCard book={b} />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

export default BookList;