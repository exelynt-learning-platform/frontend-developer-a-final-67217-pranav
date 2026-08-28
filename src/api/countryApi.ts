import { apiClient } from './client';
import type { Country } from '../types/employee';

const FALLBACK_COUNTRIES: Country[] = [
  { id: '1', name: 'United States' },
  { id: '2', name: 'India' },
  { id: '3', name: 'United Kingdom' },
  { id: '4', name: 'Canada' },
  { id: '5', name: 'Australia' },
  { id: '6', name: 'Germany' },
  { id: '7', name: 'Japan' },
  { id: '8', name: 'France' },
];

export const countryApi = {
  getCountries: async (): Promise<Country[]> => {
    try {
      const response = await apiClient.get<Country[]>('/country');
      if (Array.isArray(response.data) && response.data.length > 0) {
        // Normalize object keys if API returns 'country' field instead of 'name'
        return response.data.map((c, index) => ({
          id: c.id || String(index + 1),
          name: c.name || c.country || `Country ${index + 1}`,
        }));
      }
      return FALLBACK_COUNTRIES;
    } catch (error) {
      console.warn('Failed to fetch countries from Mock API, using fallback data.', error);
      return FALLBACK_COUNTRIES;
    }
  },
};
