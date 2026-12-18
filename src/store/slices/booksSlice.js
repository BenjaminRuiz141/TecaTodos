import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchGenresGraphQL,
  fetchBooksByGenreGraphQL,
} from '../../services/graphqlApi.js';

export const fetchGenres = createAsyncThunk(
  'books/fetchGenres',
  async () => {
    return await fetchGenresGraphQL();
  }
);

export const fetchBooksByGenre = createAsyncThunk(
  'books/fetchBooksByGenre',
  async ({ genre, limit = 10 }) => {
    return await fetchBooksByGenreGraphQL(genre, limit);
  }
);

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    genres: [],
    selectedGenre: '',
    books: [],
    totalInGenre: 0,
    genresStatus: 'idle',
    booksStatus: 'idle',
    error: null,
  },
  reducers: {
    setSelectedGenre(state, action) {
      state.selectedGenre = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.genresStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genresStatus = 'succeeded';
        state.genres = action.payload;
        if (!state.selectedGenre && action.payload.length > 0) {
          state.selectedGenre = action.payload[0];
        }
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.genresStatus = 'failed';
        state.error = action.error?.message || 'No se pudieron cargar los géneros';
      })
      .addCase(fetchBooksByGenre.pending, (state) => {
        state.booksStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchBooksByGenre.fulfilled, (state, action) => {
        state.booksStatus = 'succeeded';
        state.books = action.payload.books || [];
        state.totalInGenre = action.payload.totalInGenre ?? 0;
      })
      .addCase(fetchBooksByGenre.rejected, (state, action) => {
        state.booksStatus = 'failed';
        state.error = action.error?.message || 'No se pudieron cargar los libros';
      });
  },
});

export const { setSelectedGenre } = booksSlice.actions;
export default booksSlice.reducer;
