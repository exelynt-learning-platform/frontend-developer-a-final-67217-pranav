import { apiClient } from './client';
import type { Employee, EmployeeFormData } from '../types/employee';

const INITIAL_FALLBACK_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    email: 'sarah.connor@cyberdyne.com',
    mobile: '9876543210',
    country: 'United States',
    state: 'California',
    district: 'Los Angeles',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Aarav Patel',
    email: 'aarav.patel@techcorp.in',
    mobile: '9123456789',
    country: 'India',
    state: 'Maharashtra',
    district: 'Mumbai',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Emma Watson',
    email: 'emma.watson@media.co.uk',
    mobile: '8877665544',
    country: 'United Kingdom',
    state: 'England',
    district: 'London',
    createdAt: new Date().toISOString(),
  },
];

let localCacheEmployees: Employee[] = [...INITIAL_FALLBACK_EMPLOYEES];

export const employeeApi = {
  getEmployees: async (): Promise<Employee[]> => {
    try {
      const response = await apiClient.get<Employee[]>('/employee');
      if (Array.isArray(response.data)) {
        // Cache API items
        const normalized = response.data.map(emp => ({
          id: String(emp.id),
          name: emp.name || 'Unnamed Employee',
          email: emp.email || 'no-email@example.com',
          mobile: emp.mobile || '0000000000',
          country: emp.country || 'Unknown',
          state: emp.state || 'N/A',
          district: emp.district || 'N/A',
          createdAt: emp.createdAt || new Date().toISOString(),
          avatar: emp.avatar,
        }));
        localCacheEmployees = normalized.length > 0 ? normalized : [...INITIAL_FALLBACK_EMPLOYEES];
        return localCacheEmployees.map(emp => ({ ...emp }));
      }
      return localCacheEmployees.map(emp => ({ ...emp }));
    } catch (error) {
      console.warn('API fetch failed, returning cached/fallback employees', error);
      return localCacheEmployees.map(emp => ({ ...emp }));
    }
  },

  getEmployeeById: async (id: string): Promise<Employee> => {
    try {
      const response = await apiClient.get<Employee>(`/employee/${id}`);
      if (response.data && response.data.id) {
        return {
          id: String(response.data.id),
          name: response.data.name || '',
          email: response.data.email || '',
          mobile: response.data.mobile || '',
          country: response.data.country || '',
          state: response.data.state || '',
          district: response.data.district || '',
          createdAt: response.data.createdAt,
          avatar: response.data.avatar,
        };
      }
      throw new Error('Employee not found');
    } catch (_error) {
      const found = localCacheEmployees.find(e => e.id === id);
      if (found) {
        return { ...found };
      }
      throw new Error(`Employee with ID ${id} not found.`);
    }
  },

  createEmployee: async (data: EmployeeFormData): Promise<Employee> => {
    try {
      const response = await apiClient.post<Employee>('/employee', data);
      const created: Employee = {
        ...response.data,
        id: String(response.data.id || Date.now()),
      };
      localCacheEmployees = [created, ...localCacheEmployees];
      return { ...created };
    } catch (error) {
      console.warn('API create failed, adding locally', error);
      const newEmp: Employee = {
        ...data,
        id: String(Date.now()),
        createdAt: new Date().toISOString(),
      };
      localCacheEmployees = [newEmp, ...localCacheEmployees];
      return { ...newEmp };
    }
  },

  updateEmployee: async (id: string, data: EmployeeFormData): Promise<Employee> => {
    try {
      const response = await apiClient.put<Employee>(`/employee/${id}`, data);
      const updated: Employee = {
        ...response.data,
        id: String(id),
      };
      localCacheEmployees = localCacheEmployees.map(e => (e.id === id ? updated : e));
      return { ...updated };
    } catch (error) {
      console.warn('API update failed, updating locally', error);
      const updated: Employee = {
        ...data,
        id,
      };
      localCacheEmployees = localCacheEmployees.map(e => (e.id === id ? updated : e));
      return { ...updated };
    }
  },

  deleteEmployee: async (id: string): Promise<string> => {
    try {
      await apiClient.delete(`/employee/${id}`);
      localCacheEmployees = localCacheEmployees.filter(e => e.id !== id);
      return id;
    } catch (error) {
      console.warn('API delete failed, deleting locally', error);
      localCacheEmployees = localCacheEmployees.filter(e => e.id !== id);
      return id;
    }
  },
};
