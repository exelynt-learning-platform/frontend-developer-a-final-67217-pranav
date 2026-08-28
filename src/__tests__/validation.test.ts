import { describe, it, expect } from 'vitest';
import { employeeFormSchema } from '../utils/validation';

describe('Employee Form Validation Schema', () => {
  const validData = {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    mobile: '9876543210',
    country: 'United States',
    state: 'California',
    district: 'Los Angeles',
  };

  it('validates correct employee data successfully', () => {
    const result = employeeFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('fails when name is missing or too short', () => {
    const result = employeeFormSchema.safeParse({ ...validData, name: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Name is required');
    }

    const shortNameResult = employeeFormSchema.safeParse({ ...validData, name: 'A' });
    expect(shortNameResult.success).toBe(false);
    if (!shortNameResult.success) {
      expect(shortNameResult.error.issues[0].message).toBe('Name must be at least 2 characters');
    }
  });

  it('fails when email format is invalid', () => {
    const result = employeeFormSchema.safeParse({ ...validData, email: 'invalid-email' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Please enter a valid email address');
    }
  });

  it('fails when mobile is not exactly 10 digits', () => {
    const shortMobile = employeeFormSchema.safeParse({ ...validData, mobile: '12345' });
    expect(shortMobile.success).toBe(false);

    const alphaMobile = employeeFormSchema.safeParse({ ...validData, mobile: '123456789a' });
    expect(alphaMobile.success).toBe(false);

    const longMobile = employeeFormSchema.safeParse({ ...validData, mobile: '123456789012' });
    expect(longMobile.success).toBe(false);
  });

  it('fails when country, state, or district is empty', () => {
    const noCountry = employeeFormSchema.safeParse({ ...validData, country: '' });
    expect(noCountry.success).toBe(false);

    const noState = employeeFormSchema.safeParse({ ...validData, state: '' });
    expect(noState.success).toBe(false);

    const noDistrict = employeeFormSchema.safeParse({ ...validData, district: '' });
    expect(noDistrict.success).toBe(false);
  });
});
