import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import type { Employee, EmployeeFormData } from '../../types/employee';
import { EmployeeForm } from '../dumb/EmployeeForm';
import { useAppDispatch, useAppSelector } from '../../store/store';
import { createEmployee, updateEmployee } from '../../store/employeeSlice';

interface EmployeeFormModalContainerProps {
  open: boolean;
  initialData: Employee | null;
  onClose: () => void;
}

export const EmployeeFormModalContainer: React.FC<EmployeeFormModalContainerProps> = ({
  open,
  initialData,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const { countries } = useAppSelector((state) => state.country);
  const { actionStatus } = useAppSelector((state) => state.employee);

  const isEditing = Boolean(initialData);
  const isLoading = actionStatus === 'loading';

  const handleSubmit = async (formData: EmployeeFormData) => {
    if (isEditing && initialData) {
      const result = await dispatch(updateEmployee({ id: initialData.id, formData }));
      if (updateEmployee.fulfilled.match(result)) {
        onClose();
      }
    } else {
      const result = await dispatch(createEmployee(formData));
      if (createEmployee.fulfilled.match(result)) {
        onClose();
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isLoading ? undefined : onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '16px',
            p: 1,
          },
        },
      }}
      id="employee-form-dialog"
    >
      <DialogTitle sx={{ m: 0, p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
            {isEditing ? `Edit Employee (#${initialData?.id})` : 'Create New Employee'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {isEditing
              ? 'Update the employee details below'
              : 'Fill in the information to add a new employee'}
          </Typography>
        </Box>

        <IconButton
          aria-label="close modal"
          onClick={onClose}
          disabled={isLoading}
          id="close-form-dialog-btn"
          sx={{ color: (theme) => theme.palette.grey[500] }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 3 }}>
        <EmployeeForm
          initialData={initialData}
          countries={countries}
          onSubmit={handleSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
};
