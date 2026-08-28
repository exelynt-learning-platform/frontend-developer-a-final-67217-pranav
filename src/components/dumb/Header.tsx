import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Chip,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  Badge as BadgeIcon,
  Add as AddIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  PeopleAlt as PeopleIcon,
} from '@mui/icons-material';

interface HeaderProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenAddModal: () => void;
  employeeCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  onToggleTheme,
  onOpenAddModal,
  employeeCount,
}) => {
  const theme = useTheme();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: darkMode
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        borderBottom: `1px solid ${darkMode ? '#334155' : '#60a5fa'}`,
        color: '#ffffff',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Logo & Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
            >
              <PeopleIcon sx={{ fontSize: 26, color: '#ffffff' }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                component="h1"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  fontSize: { xs: '1.1rem', sm: '1.35rem' },
                  lineHeight: 1.2,
                }}
              >
                StaffHub Pro
              </Typography>
              <Typography
                variant="caption"
                sx={{ opacity: 0.85, fontSize: '0.75rem', fontWeight: 500 }}
              >
                Employee Management Platform
              </Typography>
            </Box>

            <Chip
              icon={<BadgeIcon sx={{ fontSize: '14px !important', color: '#fff !important' }} />}
              label={`${employeeCount} ${employeeCount === 1 ? 'Employee' : 'Employees'}`}
              size="small"
              sx={{
                ml: { xs: 0, sm: 1 },
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.75rem',
                display: { xs: 'none', sm: 'inline-flex' },
              }}
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Tooltip title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <IconButton
                onClick={onToggleTheme}
                color="inherit"
                aria-label="toggle theme"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.12)',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.25)' },
                  borderRadius: '10px',
                  p: 1,
                }}
              >
                {darkMode ? (
                  <LightModeIcon sx={{ color: '#fbbf24' }} />
                ) : (
                  <DarkModeIcon sx={{ color: '#ffffff' }} />
                )}
              </IconButton>
            </Tooltip>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={onOpenAddModal}
              id="add-employee-button"
              sx={{
                bgcolor: '#ffffff',
                color: theme.palette.primary.main,
                fontWeight: 700,
                textTransform: 'none',
                px: 2.5,
                py: 1,
                borderRadius: '10px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                '&:hover': {
                  bgcolor: '#f8fafc',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              Add Employee
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
