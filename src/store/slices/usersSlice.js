import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUsersRest } from '../../services/restApi.js';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    return await fetchUsersRest();
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error?.message || 'No se pudieron cargar los usuarios';
      });
  },
});

export default usersSlice.reducer;
