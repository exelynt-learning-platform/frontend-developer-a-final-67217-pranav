import React from 'react';
import { Paper, Typography, Button, Avatar } from '@mui/material';
import { PeopleOutlined as PeopleIcon, Add as AddIcon } from '@mui/icons-material';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onAddClick?: () => void;
  showAddButton?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Employees Found',
  description = 'There are currently no employee records available. Add your first employee to get started!',
  onAddClick,
  showAddButton = true,
}) => {
  return (
    <Paper
      elevation={0}
      id="empty-state-paper"
      sx={{
        p: 6,
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px border-dashed',
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Avatar
        sx={{
          width: 72,
          height: 72,
          bgcolor: 'primary.light',
          color: 'primary.main',
          mx: 'auto',
          mb: 2,
          opacity: 0.8,
        }}
      >
        <PeopleIcon sx={{ fontSize: 40 }} />
      </Avatar>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 450, mx: 'auto' }}>
        {description}
      </Typography>

      {showAddButton && onAddClick && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAddClick}
          id="empty-state-add-btn"
          sx={{ borderRadius: '10px', textTransform: 'none', px: 3, fontWeight: 700 }}
        >
          Add First Employee
        </Button>
      )}
    </Paper>
  );
};
