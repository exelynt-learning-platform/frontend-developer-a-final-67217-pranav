import React, { useState } from 'react';
import {
  Paper,
  InputBase,
  IconButton,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Clear as ClearIcon,
  PersonSearch as PersonSearchIcon,
  InfoOutlined as InfoIcon,
} from '@mui/icons-material';

interface EmployeeSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: (id: string) => void;
  onClearSearch: () => void;
  searchStatus: 'idle' | 'loading' | 'succeeded' | 'not_found' | 'failed';
  searchError: string | null;
  searchedEmployeeCount?: number;
}

export const EmployeeSearch: React.FC<EmployeeSearchProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onClearSearch,
  searchStatus,
  searchError,
}) => {
  const [localInput, setLocalInput] = useState(searchQuery);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalInput(val);
    onSearchChange(val);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localInput.trim()) {
      onSearchSubmit(localInput.trim());
    }
  };

  const handleClear = () => {
    setLocalInput('');
    onClearSearch();
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Paper
        component="form"
        onSubmit={handleFormSubmit}
        elevation={0}
        sx={{
          p: '4px 8px',
          display: 'flex',
          alignItems: 'center',
          borderRadius: '12px',
          border: '2px solid',
          borderColor:
            searchStatus === 'not_found'
              ? '#ef4444'
              : searchStatus === 'succeeded'
              ? '#10b981'
              : 'divider',
          transition: 'all 0.2s ease-in-out',
          bgcolor: 'background.paper',
          boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
        }}
      >
        <IconButton sx={{ p: '10px', color: 'primary.main' }} aria-label="search icon">
          <PersonSearchIcon />
        </IconButton>

        <InputBase
          sx={{ ml: 1, flex: 1, fontSize: '0.95rem', fontWeight: 500 }}
          placeholder="Search employee by ID (e.g. 1, 2, 3...)"
          inputProps={{ 'aria-label': 'search employee by ID', id: 'employee-search-input' }}
          value={localInput}
          onChange={handleInputChange}
        />

        {localInput && (
          <IconButton
            size="small"
            onClick={handleClear}
            aria-label="clear search"
            id="clear-search-button"
            sx={{ mr: 1, color: 'text.secondary' }}
          >
            <ClearIcon fontSize="small" />
          </IconButton>
        )}

        <Button
          type="submit"
          variant="contained"
          size="medium"
          disabled={!localInput.trim() || searchStatus === 'loading'}
          id="submit-search-button"
          sx={{
            borderRadius: '8px',
            textTransform: 'none',
            fontWeight: 600,
            px: 2.5,
            py: 0.8,
          }}
        >
          {searchStatus === 'loading' ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            'Search ID'
          )}
        </Button>
      </Paper>

      {/* Clear feedback alert when employee is not found */}
      {searchStatus === 'not_found' && (
        <Alert
          severity="warning"
          variant="filled"
          onClose={handleClear}
          icon={<InfoIcon />}
          id="search-not-found-alert"
          sx={{
            mt: 2,
            borderRadius: '10px',
            fontWeight: 600,
            animation: 'fadeIn 0.3s ease-in',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {searchError || `No employee found with ID "${searchQuery}". Please check the ID and try again.`}
          </Typography>
        </Alert>
      )}

      {/* Filter indicator */}
      {searchStatus === 'succeeded' && searchQuery && (
        <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Active Filter:
          </Typography>
          <Chip
            label={`Searching ID: ${searchQuery}`}
            color="primary"
            size="small"
            onDelete={handleClear}
            sx={{ fontWeight: 600 }}
          />
        </Box>
      )}
    </Box>
  );
};
