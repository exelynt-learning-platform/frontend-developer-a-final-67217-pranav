import React from 'react';
import { Snackbar, Alert } from '@mui/material';
import type { ToastState } from '../../store/employeeSlice';

interface ToastNotificationProps {
  toast: ToastState | null;
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <Snackbar
      open={Boolean(toast)}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      id="toast-notification-snackbar"
    >
      <Alert
        onClose={onClose}
        severity={toast.type}
        variant="filled"
        sx={{
          width: '100%',
          borderRadius: '10px',
          fontWeight: 600,
          boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
        }}
      >
        {toast.message}
      </Alert>
    </Snackbar>
  );
};
