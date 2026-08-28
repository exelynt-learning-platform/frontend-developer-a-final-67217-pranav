import React, { useEffect, useState } from 'react';
import { Container, Box } from '@mui/material';
import { Header } from '../dumb/Header';
import { EmployeeSearch } from '../dumb/EmployeeSearch';
import { EmployeeTable } from '../dumb/EmployeeTable';
import { DeleteConfirmModal } from '../dumb/DeleteConfirmModal';
import { EmployeeDetailsModal } from '../dumb/EmployeeDetailsModal';
import { EmployeeFormModalContainer } from './EmployeeFormModalContainer';
import { LoadingState } from '../dumb/LoadingState';
import { ErrorState } from '../dumb/ErrorState';
import { EmptyState } from '../dumb/EmptyState';
import { ToastNotification } from '../dumb/ToastNotification';

import { useAppDispatch, useAppSelector } from '../../store/store';
import {
  fetchEmployees,
  fetchEmployeeById,
  deleteEmployee,
  setSearchQuery,
  clearSearch,
  clearToast,
  setSelectedEmployee,
} from '../../store/employeeSlice';
import { fetchCountries } from '../../store/countrySlice';
import type { Employee } from '../../types/employee';

interface EmployeeManagementContainerProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const EmployeeManagementContainer: React.FC<EmployeeManagementContainerProps> = ({
  darkMode,
  onToggleTheme,
}) => {
  const dispatch = useAppDispatch();
  const {
    employees,
    selectedEmployee,
    searchQuery,
    searchedEmployee,
    searchStatus,
    searchError,
    status,
    error,
    actionStatus,
    toast,
  } = useAppSelector((state) => state.employee);

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);

  // Fetch initial data on mount
  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchCountries());
  }, [dispatch]);

  // Handle Search Submit
  const handleSearchSubmit = (id: string) => {
    if (id.trim()) {
      dispatch(fetchEmployeeById(id.trim()));
    }
  };

  // Handle Clear Search
  const handleClearSearch = () => {
    dispatch(clearSearch());
  };

  // Handle Add Click
  const handleOpenAddModal = () => {
    dispatch(setSelectedEmployee(null));
    setIsFormModalOpen(true);
  };

  // Handle Edit Click
  const handleOpenEditModal = (emp: Employee) => {
    dispatch(setSelectedEmployee(emp));
    setIsFormModalOpen(true);
  };

  // Handle View Click
  const handleOpenDetailsModal = (emp: Employee) => {
    dispatch(setSelectedEmployee(emp));
    setIsDetailsModalOpen(true);
  };

  // Handle Delete Click (Open confirm modal)
  const handleOpenDeleteModal = (emp: Employee) => {
    setEmployeeToDelete(emp);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (employeeToDelete) {
      const result = await dispatch(deleteEmployee(employeeToDelete.id));
      if (deleteEmployee.fulfilled.match(result)) {
        setIsDeleteModalOpen(false);
        setEmployeeToDelete(null);
      }
    }
  };

  // Retry Fetch
  const handleRetryFetch = () => {
    dispatch(fetchEmployees());
    dispatch(fetchCountries());
  };

  // Filtered employees list based on search state
  const displayEmployees = searchedEmployee
    ? [searchedEmployee]
    : searchStatus === 'not_found'
    ? []
    : employees;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 6 }}>
      {/* Dumb Header */}
      <Header
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
        onOpenAddModal={handleOpenAddModal}
        employeeCount={employees.length}
      />

      {/* Main Content Area */}
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        {/* Search Bar Container */}
        <EmployeeSearch
          searchQuery={searchQuery}
          onSearchChange={(query) => dispatch(setSearchQuery(query))}
          onSearchSubmit={handleSearchSubmit}
          onClearSearch={handleClearSearch}
          searchStatus={searchStatus}
          searchError={searchError}
        />

        {/* Content based on state */}
        {status === 'loading' ? (
          <LoadingState />
        ) : status === 'failed' ? (
          <ErrorState message={error || undefined} onRetry={handleRetryFetch} />
        ) : displayEmployees.length === 0 && searchStatus !== 'not_found' ? (
          <EmptyState onAddClick={handleOpenAddModal} />
        ) : (
          <EmployeeTable
            employees={displayEmployees}
            onView={handleOpenDetailsModal}
            onEdit={handleOpenEditModal}
            onDelete={handleOpenDeleteModal}
          />
        )}
      </Container>

      {/* Smart Form Modal Container for Add & Edit */}
      <EmployeeFormModalContainer
        open={isFormModalOpen}
        initialData={selectedEmployee}
        onClose={() => {
          setIsFormModalOpen(false);
          dispatch(setSelectedEmployee(null));
        }}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        open={isDeleteModalOpen}
        employee={employeeToDelete}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setEmployeeToDelete(null);
        }}
        isLoading={actionStatus === 'loading'}
      />

      {/* Employee Details Modal */}
      <EmployeeDetailsModal
        open={isDetailsModalOpen}
        employee={selectedEmployee}
        onClose={() => {
          setIsDetailsModalOpen(false);
          dispatch(setSelectedEmployee(null));
        }}
        onEdit={(emp) => {
          setIsDetailsModalOpen(false);
          handleOpenEditModal(emp);
        }}
      />

      {/* Toast Notifications */}
      <ToastNotification toast={toast} onClose={() => dispatch(clearToast())} />
    </Box>
  );
};
