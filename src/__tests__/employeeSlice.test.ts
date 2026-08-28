import { describe, it, expect } from 'vitest';
import employeeReducer, {
  setSelectedEmployee,
  setSearchQuery,
  clearSearch,
  showToast,
  clearToast,
  fetchEmployees,
  fetchEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../store/employeeSlice';
import type { Employee } from '../types/employee';

const mockEmployee: Employee = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  mobile: '9876543210',
  country: 'India',
  state: 'Maharashtra',
  district: 'Mumbai',
};

describe('Employee Redux Slice', () => {
  const initialState = {
    employees: [],
    selectedEmployee: null,
    searchQuery: '',
    searchedEmployee: null,
    searchStatus: 'idle' as const,
    searchError: null,
    status: 'idle' as const,
    error: null,
    actionStatus: 'idle' as const,
    toast: null,
  };

  it('handles initial state', () => {
    expect(employeeReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('handles setSelectedEmployee', () => {
    const state = employeeReducer(initialState, setSelectedEmployee(mockEmployee));
    expect(state.selectedEmployee).toEqual(mockEmployee);
  });

  it('handles setSearchQuery and clearSearch', () => {
    let state = employeeReducer(initialState, setSearchQuery('123'));
    expect(state.searchQuery).toBe('123');

    state = employeeReducer(state, clearSearch());
    expect(state.searchQuery).toBe('');
    expect(state.searchedEmployee).toBeNull();
    expect(state.searchStatus).toBe('idle');
  });

  it('handles showToast and clearToast', () => {
    let state = employeeReducer(
      initialState,
      showToast({ message: 'Success message', type: 'success' })
    );
    expect(state.toast).toEqual({ message: 'Success message', type: 'success' });

    state = employeeReducer(state, clearToast());
    expect(state.toast).toBeNull();
  });

  it('handles fetchEmployees.fulfilled', () => {
    const action = { type: fetchEmployees.fulfilled.type, payload: [mockEmployee] };
    const state = employeeReducer(initialState, action);
    expect(state.status).toBe('succeeded');
    expect(state.employees).toEqual([mockEmployee]);
  });

  it('handles fetchEmployeeById.fulfilled and rejected', () => {
    // Fulfilled
    const fulfilledAction = { type: fetchEmployeeById.fulfilled.type, payload: mockEmployee };
    let state = employeeReducer(initialState, fulfilledAction);
    expect(state.searchStatus).toBe('succeeded');
    expect(state.searchedEmployee).toEqual(mockEmployee);

    // Rejected
    const rejectedAction = {
      type: fetchEmployeeById.rejected.type,
      payload: 'Employee not found',
    };
    state = employeeReducer(initialState, rejectedAction);
    expect(state.searchStatus).toBe('not_found');
    expect(state.searchError).toBe('Employee not found');
  });

  it('handles createEmployee.fulfilled', () => {
    const action = { type: createEmployee.fulfilled.type, payload: mockEmployee };
    const state = employeeReducer(initialState, action);
    expect(state.employees).toContainEqual(mockEmployee);
    expect(state.toast?.type).toBe('success');
  });

  it('handles updateEmployee.fulfilled', () => {
    const existingState = {
      ...initialState,
      employees: [mockEmployee],
    };
    const updatedEmp = { ...mockEmployee, name: 'John Updated' };
    const action = { type: updateEmployee.fulfilled.type, payload: updatedEmp };
    const state = employeeReducer(existingState, action);
    expect(state.employees[0].name).toBe('John Updated');
  });

  it('handles deleteEmployee.fulfilled', () => {
    const existingState = {
      ...initialState,
      employees: [mockEmployee],
    };
    const action = { type: deleteEmployee.fulfilled.type, payload: '1' };
    const state = employeeReducer(existingState, action);
    expect(state.employees).toHaveLength(0);
  });
});
