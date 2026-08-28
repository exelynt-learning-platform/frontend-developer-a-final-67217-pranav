import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Public as PublicIcon,
  LocationCity as LocationCityIcon,
  Map as MapIcon,
} from '@mui/icons-material';

import type { Country, Employee, EmployeeFormData } from '../../types/employee';
import { employeeFormSchema, type EmployeeFormSchemaType } from '../../utils/validation';

interface EmployeeFormProps {
  initialData?: Employee | null;
  countries: Country[];
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  initialData,
  countries,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const isEditing = Boolean(initialData);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormSchemaType>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: {
      name: '',
      email: '',
      mobile: '',
      country: '',
      state: '',
      district: '',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name || '',
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        country: initialData.country || '',
        state: initialData.state || '',
        district: initialData.district || '',
      });
    } else {
      reset({
        name: '',
        email: '',
        mobile: '',
        country: countries[0]?.name || '',
        state: '',
        district: '',
      });
    }
  }, [initialData, reset, countries]);

  const onFormSubmit = (data: EmployeeFormSchemaType) => {
    onSubmit(data);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onFormSubmit)}
      noValidate
      id="employee-form"
      sx={{ pt: 1 }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        {/* Name Field */}
        <Box>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Full Name"
                placeholder="e.g. John Doe"
                error={Boolean(errors.name)}
                helperText={errors.name?.message}
                disabled={isLoading}
                id="form-input-name"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>

        {/* Email Field */}
        <Box>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Email Address"
                placeholder="john.doe@example.com"
                type="email"
                error={Boolean(errors.email)}
                helperText={errors.email?.message}
                disabled={isLoading}
                id="form-input-email"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>

        {/* Mobile Field */}
        <Box>
          <Controller
            name="mobile"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Mobile Number (10 Digits)"
                placeholder="9876543210"
                error={Boolean(errors.mobile)}
                helperText={errors.mobile?.message}
                disabled={isLoading}
                id="form-input-mobile"
                slotProps={{
                  htmlInput: { maxLength: 10 },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>

        {/* Country Select Field */}
        <Box>
          <Controller
            name="country"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={Boolean(errors.country)} disabled={isLoading}>
                <InputLabel id="country-select-label">Country</InputLabel>
                <Select
                  {...field}
                  labelId="country-select-label"
                  label="Country"
                  id="form-select-country"
                  startAdornment={
                    <InputAdornment position="start" sx={{ mr: 1 }}>
                      <PublicIcon color="action" />
                    </InputAdornment>
                  }
                >
                  {countries.map((c) => (
                    <MenuItem key={c.id} value={c.name}>
                      {c.name}
                    </MenuItem>
                  ))}
                </Select>
                {errors.country && (
                  <FormHelperText id="country-error-text">
                    {errors.country.message}
                  </FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Box>

        {/* State Field */}
        <Box>
          <Controller
            name="state"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="State / Region"
                placeholder="e.g. California / Maharashtra"
                error={Boolean(errors.state)}
                helperText={errors.state?.message}
                disabled={isLoading}
                id="form-input-state"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <MapIcon color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>

        {/* District Field */}
        <Box>
          <Controller
            name="district"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="District / City"
                placeholder="e.g. Los Angeles / Mumbai"
                error={Boolean(errors.district)}
                helperText={errors.district?.message}
                disabled={isLoading}
                id="form-input-district"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationCityIcon color="action" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </Box>
      </Box>

      {/* Form Action Buttons */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 3 }}>
        <Button
          onClick={onCancel}
          disabled={isLoading}
          variant="outlined"
          id="cancel-form-button"
          sx={{ borderRadius: '8px', textTransform: 'none', px: 3 }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isLoading}
          id="submit-form-button"
          sx={{ borderRadius: '8px', textTransform: 'none', px: 3.5, fontWeight: 700 }}
        >
          {isLoading ? (
            <CircularProgress size={24} color="inherit" />
          ) : isEditing ? (
            'Update Employee'
          ) : (
            'Create Employee'
          )}
        </Button>
      </Box>
    </Box>
  );
};
