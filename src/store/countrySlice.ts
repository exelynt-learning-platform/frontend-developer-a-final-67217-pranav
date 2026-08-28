import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Country } from '../types/employee';
import { countryApi } from '../api/countryApi';

interface CountryState {
  countries: Country[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CountryState = {
  countries: [],
  status: 'idle',
  error: null,
};

export const fetchCountries = createAsyncThunk(
  'country/fetchCountries',
  async (_, { rejectWithValue }) => {
    try {
      const data = await countryApi.getCountries();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to load countries');
    }
  }
);

const countrySlice = createSlice({
  name: 'country',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.countries = action.payload;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Could not fetch countries';
      });
  },
});

export default countrySlice.reducer;
