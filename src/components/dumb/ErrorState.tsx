import React from 'react';
import { Paper, Typography, Button, Avatar } from '@mui/material';
import { ErrorOutlined as ErrorIcon, Refresh as RefreshIcon } from '@mui/icons-material';

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'An error occurred while loading employee data.',
  onRetry,
}) => {
  return (
    <Paper
      elevation={0}
      id="error-state-paper"
      sx={{
        p: 5,
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px solid',
        borderColor: 'error.light',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(239, 68, 68, 0.08)' : '#fef2f2',
      }}
    >
      <Avatar
        sx={{
          width: 64,
          height: 64,
          bgcolor: 'error.light',
          color: 'error.main',
          mx: 'auto',
          mb: 2,
        }}
      >
        <ErrorIcon sx={{ fontSize: 36 }} />
      </Avatar>

      <Typography variant="h6" color="error.main" sx={{ fontWeight: 700, mb: 1 }}>
        Failed to Load Data
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
        {message}
      </Typography>

      <Button
        variant="contained"
        color="error"
        startIcon={<RefreshIcon />}
        onClick={onRetry}
        id="retry-button"
        sx={{ borderRadius: '10px', textTransform: 'none', px: 3, fontWeight: 700 }}
      >
        Retry Loading
      </Button>
    </Paper>
  );
};
