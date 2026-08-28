import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Employee, EmployeeFormData } from '../types/employee';
import { employeeApi } from '../api/employeeApi';

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface EmployeeState {
  employees: Employee[];
  selectedEmployee: Employee | null;
  searchQuery: string;
  searchedEmployee: Employee | null;
  searchStatus: 'idle' | 'loading' | 'succeeded' | 'not_found' | 'failed';
  searchError: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  actionStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  toast: ToastState | null;
}

const initialState: EmployeeState = {
  employees: [],
  selectedEmployee: null,
  searchQuery: '',
  searchedEmployee: null,
  searchStatus: 'idle',
  searchError: null,
  status: 'idle',
  error: null,
  actionStatus: 'idle',
  toast: null,
};

export const fetchEmployees = createAsyncThunk(
  'employee/fetchEmployees',
  async (_, { rejectWithValue }) => {
    try {
      const data = await employeeApi.getEmployees();
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to fetch employees list');
    }
  }
);

export const fetchEmployeeById = createAsyncThunk(
  'employee/fetchEmployeeById',
  async (id: string, { rejectWithValue }) => {
    try {
      const data = await employeeApi.getEmployeeById(id);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || `No employee found with ID "${id}"`);
    }
  }
);

export const createEmployee = createAsyncThunk(
  'employee/createEmployee',
  async (formData: EmployeeFormData, { rejectWithValue }) => {
    try {
      const data = await employeeApi.createEmployee(formData);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to create employee');
    }
  }
);

export const updateEmployee = createAsyncThunk(
  'employee/updateEmployee',
  async ({ id, formData }: { id: string; formData: EmployeeFormData }, { rejectWithValue }) => {
    try {
      const data = await employeeApi.updateEmployee(id, formData);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to update employee');
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employee/deleteEmployee',
  async (id: string, { rejectWithValue }) => {
    try {
      await employeeApi.deleteEmployee(id);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Failed to delete employee');
    }
  }
);

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    setSelectedEmployee: (state, action: PayloadAction<Employee | null>) => {
      state.selectedEmployee = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      if (!action.payload.trim()) {
        state.searchedEmployee = null;
        state.searchStatus = 'idle';
        state.searchError = null;
      }
    },
    clearSearch: (state) => {
      state.searchQuery = '';
      state.searchedEmployee = null;
      state.searchStatus = 'idle';
      state.searchError = null;
    },
    showToast: (state, action: PayloadAction<ToastState>) => {
      state.toast = action.payload;
    },
    clearToast: (state) => {
      state.toast = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchEmployees
      .addCase(fetchEmployees.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.employees = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Failed to load employees';
      })
      // fetchEmployeeById
      .addCase(fetchEmployeeById.pending, (state) => {
        state.searchStatus = 'loading';
        state.searchError = null;
        state.searchedEmployee = null;
      })
      .addCase(fetchEmployeeById.fulfilled, (state, action) => {
        state.searchStatus = 'succeeded';
        state.searchedEmployee = action.payload;
        state.toast = {
          message: `Found employee: ${action.payload.name}`,
          type: 'success',
        };
      })
      .addCase(fetchEmployeeById.rejected, (state, action) => {
        state.searchStatus = 'not_found';
        state.searchError = (action.payload as string) || 'Employee not found';
        state.searchedEmployee = null;
        state.toast = {
          message: state.searchError,
          type: 'error',
        };
      })
      // createEmployee
      .addCase(createEmployee.pending, (state) => {
        state.actionStatus = 'loading';
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.actionStatus = 'succeeded';
        state.employees = [action.payload, ...state.employees];
        state.toast = {
          message: `Employee "${action.payload.name}" created successfully!`,
          type: 'success',
        };
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.actionStatus = 'failed';
        state.toast = {
          message: (action.payload as string) || 'Could not create employee.',
          type: 'error',
        };
      })
      // updateEmployee
      .addCase(updateEmployee.pending, (state) => {
        state.actionStatus = 'loading';
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.actionStatus = 'succeeded';
        state.employees = state.employees.map(emp =>
          emp.id === action.payload.id ? action.payload : emp
        );
        if (state.searchedEmployee && state.searchedEmployee.id === action.payload.id) {
          state.searchedEmployee = action.payload;
        }
        state.selectedEmployee = null;
        state.toast = {
          message: `Employee "${action.payload.name}" updated successfully!`,
          type: 'success',
        };
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.actionStatus = 'failed';
        state.toast = {
          message: (action.payload as string) || 'Could not update employee.',
          type: 'error',
        };
      })
      // deleteEmployee
      .addCase(deleteEmployee.pending, (state) => {
        state.actionStatus = 'loading';
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.actionStatus = 'succeeded';
        const deletedEmp = state.employees.find(e => e.id === action.payload);
        state.employees = state.employees.filter(e => e.id !== action.payload);
        if (state.searchedEmployee && state.searchedEmployee.id === action.payload) {
          state.searchedEmployee = null;
          state.searchStatus = 'idle';
        }
        state.toast = {
          message: deletedEmp
            ? `Employee "${deletedEmp.name}" deleted successfully!`
            : 'Employee deleted successfully!',
          type: 'success',
        };
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.actionStatus = 'failed';
        state.toast = {
          message: (action.payload as string) || 'Could not delete employee.',
          type: 'error',
        };
      });
  },
});

export const {
  setSelectedEmployee,
  setSearchQuery,
  clearSearch,
  showToast,
  clearToast,
  clearError,
} = employeeSlice.actions;

export default employeeSlice.reducer;
