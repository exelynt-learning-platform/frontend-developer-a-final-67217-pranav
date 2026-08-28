import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Avatar,
  Divider,
  Chip,
} from '@mui/material';
import {
  Phone as PhoneIcon,
  Email as EmailIcon,
  Public as PublicIcon,
  LocationCity as LocationCityIcon,
  Map as MapIcon,
  Badge as BadgeIcon,
} from '@mui/icons-material';
import type { Employee } from '../../types/employee';

interface EmployeeDetailsModalProps {
  open: boolean;
  employee: Employee | null;
  onClose: () => void;
  onEdit: (employee: Employee) => void;
}

export const EmployeeDetailsModal: React.FC<EmployeeDetailsModalProps> = ({
  open,
  employee,
  onClose,
  onEdit,
}) => {
  if (!employee) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '16px',
            overflow: 'hidden',
          },
        },
      }}
    >
      {/* Modal Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          color: '#ffffff',
          py: 3,
          px: 3,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Avatar
          sx={{
            width: 60,
            height: 60,
            bgcolor: '#ffffff',
            color: '#1e3a8a',
            fontSize: '1.5rem',
            fontWeight: 800,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          {employee.name.charAt(0).toUpperCase()}
        </Avatar>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {employee.name}
            </Typography>
            <Chip
              label={`ID: #${employee.id}`}
              size="small"
              sx={{ bgcolor: 'rgba(255, 255, 255, 0.25)', color: '#fff', fontWeight: 700 }}
            />
          </Box>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            {employee.email}
          </Typography>
        </Box>
      </Box>

      <DialogContent sx={{ py: 3, px: 3 }}>
        <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
          Employee Information
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <BadgeIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Employee ID
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.id}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <PhoneIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Mobile Number
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.mobile}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <EmailIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Email
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.email}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <PublicIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                Country
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.country}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <MapIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                State
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.state || 'N/A'}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <LocationCityIcon color="action" />
            <Box>
              <Typography variant="caption" color="text.secondary">
                District
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {employee.district || 'N/A'}
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 2, justifyContent: 'space-between' }}>
        <Button onClick={onClose} variant="outlined" id="close-details-btn">
          Close
        </Button>
        <Button
          onClick={() => {
            onClose();
            onEdit(employee);
          }}
          variant="contained"
          id="edit-details-btn"
        >
          Edit Employee
        </Button>
      </DialogActions>
    </Dialog>
  );
};
