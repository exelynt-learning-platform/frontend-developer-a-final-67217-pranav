import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Typography,
  Chip,
  Box,
  Avatar,
  TablePagination,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Public as PublicIcon,
} from '@mui/icons-material';
import type { Employee } from '../../types/employee';

interface EmployeeTableProps {
  employees: Employee[];
  onView: (employee: Employee) => void;
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  onView,
  onEdit,
  onDelete,
}) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedEmployees = employees.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const getRandomGradient = (name: string) => {
    const colors = [
      'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
      'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      'linear-gradient(135deg, #10b981 0%, #047857 100%)',
      'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      }}
    >
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="employee table">
          <TableHead>
            <TableRow
              sx={{
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? '#1e293b' : '#f8fafc',
              }}
            >
              <TableCell sx={{ fontWeight: 700, py: 2 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700, py: 2 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700, py: 2 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 700, py: 2 }}>Mobile</TableCell>
              <TableCell sx={{ fontWeight: 700, py: 2 }}>Country</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700, py: 2 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedEmployees.map((employee) => (
              <TableRow
                key={employee.id}
                hover
                id={`employee-row-${employee.id}`}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  transition: 'background-color 0.15s ease',
                }}
              >
                {/* ID Column */}
                <TableCell>
                  <Chip
                    label={`#${employee.id}`}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 700, fontSize: '0.75rem' }}
                  />
                </TableCell>

                {/* Name Column */}
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        background: getRandomGradient(employee.name),
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#fff',
                      }}
                    >
                      {employee.name.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {employee.name}
                      </Typography>
                      {employee.state && employee.district && (
                        <Typography variant="caption" color="text.secondary">
                          {employee.district}, {employee.state}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </TableCell>

                {/* Email Column */}
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <EmailIcon fontSize="small" sx={{ color: 'text.secondary', fontSize: '1rem' }} />
                    <Typography variant="body2" color="text.primary">
                      {employee.email}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Mobile Column */}
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <PhoneIcon fontSize="small" sx={{ color: 'text.secondary', fontSize: '1rem' }} />
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                      {employee.mobile}
                    </Typography>
                  </Box>
                </TableCell>

                {/* Country Column */}
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <PublicIcon fontSize="small" color="action" sx={{ fontSize: '1rem' }} />
                    <Chip
                      label={employee.country}
                      size="small"
                      sx={{
                        bgcolor: (theme) =>
                          theme.palette.mode === 'dark'
                            ? 'rgba(59, 130, 246, 0.2)'
                            : 'rgba(59, 130, 246, 0.1)',
                        color: 'primary.main',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                      }}
                    />
                  </Box>
                </TableCell>

                {/* Actions Column */}
                <TableCell align="center">
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        color="info"
                        onClick={() => onView(employee)}
                        id={`view-btn-${employee.id}`}
                        aria-label={`view employee ${employee.name}`}
                      >
                        <ViewIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Edit Employee">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => onEdit(employee)}
                        id={`edit-btn-${employee.id}`}
                        aria-label={`edit employee ${employee.name}`}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete Employee">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(employee)}
                        id={`delete-btn-${employee.id}`}
                        aria-label={`delete employee ${employee.name}`}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={employees.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};
