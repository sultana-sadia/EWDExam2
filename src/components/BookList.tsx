import { Alert, Box, CircularProgress, Paper } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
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
  const { data, isLoading, isError, error } = useQuery(
    ['books', query, page, limit],
    () => searchBooks(query, page, limit)
  );

  const books: BookSummary[] = data?.docs || [];

  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (isLoading) return <CircularProgress />;
  if (isError) return <Alert severity="error">{String(error)}</Alert>;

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