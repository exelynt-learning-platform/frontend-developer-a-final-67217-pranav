import { z } from 'zod';

export const employeeFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must not exceed 50 characters'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  mobile: z
    .string()
    .trim()
    .min(1, 'Mobile number is required')
    .regex(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  country: z
    .string()
    .trim()
    .min(1, 'Country selection is required'),
  state: z
    .string()
    .trim()
    .min(1, 'State is required')
    .min(2, 'State must be at least 2 characters')
    .max(50, 'State must not exceed 50 characters'),
  district: z
    .string()
    .trim()
    .min(1, 'District is required')
    .min(2, 'District must be at least 2 characters')
    .max(50, 'District must not exceed 50 characters'),
});

export type EmployeeFormSchemaType = z.infer<typeof employeeFormSchema>;
