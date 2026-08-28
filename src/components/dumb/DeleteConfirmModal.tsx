import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Avatar,
  CircularProgress,
} from '@mui/material';
import { WarningAmber as WarningIcon } from '@mui/icons-material';
import type { Employee } from '../../types/employee';

interface DeleteConfirmModalProps {
  open: boolean;
  employee: Employee | null;
  onConfirm: () => void;
  onClose: () => void;
  isLoading?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  open,
  employee,
  onConfirm,
  onClose,
  isLoading = false,
}) => {
  if (!employee) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '16px',
            p: 1,
          },
        },
      }}
    >
      <DialogTitle sx={{ textAlign: 'center', pt: 3, pb: 1 }}>
        <Avatar
          sx={{
            width: 56,
            height: 56,
            bgcolor: 'error.light',
            color: 'error.main',
            mx: 'auto',
            mb: 1.5,
          }}
        >
          <WarningIcon sx={{ fontSize: 32 }} />
        </Avatar>
        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
          Confirm Delete
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ textAlign: 'center', pb: 2 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Are you sure you want to delete employee{' '}
          <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
            "{employee.name}"
          </Box>{' '}
          (ID: #{employee.id})?
        </Typography>
        <Typography variant="caption" color="error.main" sx={{ fontWeight: 600 }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', gap: 1.5, pb: 3, px: 3 }}>
        <Button
          onClick={onClose}
          disabled={isLoading}
          variant="outlined"
          id="cancel-delete-btn"
          sx={{ borderRadius: '8px', textTransform: 'none', px: 3, flex: 1 }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          variant="contained"
          color="error"
          id="confirm-delete-btn"
          sx={{ borderRadius: '8px', textTransform: 'none', px: 3, flex: 1, fontWeight: 700 }}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
