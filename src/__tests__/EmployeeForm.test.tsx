import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { EmployeeForm } from '../components/dumb/EmployeeForm';
import type { Country, Employee } from '../types/employee';

const mockCountries: Country[] = [
  { id: '1', name: 'United States' },
  { id: '2', name: 'India' },
];

const mockEmployee: Employee = {
  id: '1',
  name: 'Alice Smith',
  email: 'alice@example.com',
  mobile: '9876543210',
  country: 'United States',
  state: 'New York',
  district: 'Manhattan',
};

describe('EmployeeForm Component', () => {
  it('renders all required form input fields', () => {
    render(
      <EmployeeForm
        countries={mockCountries}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mobile Number/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/State/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/District/i)).toBeInTheDocument();
  });

  it('pre-populates form fields when editing an existing employee', () => {
    render(
      <EmployeeForm
        initialData={mockEmployee}
        countries={mockCountries}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect((screen.getByLabelText(/Full Name/i) as HTMLInputElement).value).toBe('Alice Smith');
    expect((screen.getByLabelText(/Email Address/i) as HTMLInputElement).value).toBe('alice@example.com');
    expect((screen.getByLabelText(/Mobile Number/i) as HTMLInputElement).value).toBe('9876543210');
    expect((screen.getByLabelText(/State/i) as HTMLInputElement).value).toBe('New York');
    expect((screen.getByLabelText(/District/i) as HTMLInputElement).value).toBe('Manhattan');
  });

  it('displays validation error messages when submitting empty form', async () => {
    render(
      <EmployeeForm
        countries={mockCountries}
        onSubmit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const submitBtn = screen.getByRole('button', { name: /Create Employee/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Mobile number is required/i)).toBeInTheDocument();
    });
  });

  it('triggers onSubmit callback with correct values when valid data is entered', async () => {
    const handleSubmit = vi.fn();
    render(
      <EmployeeForm
        countries={mockCountries}
        onSubmit={handleSubmit}
        onCancel={vi.fn()}
      />
    );

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Robert Brown' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'robert@test.com' } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), { target: { value: '9123456789' } });
    fireEvent.change(screen.getByLabelText(/State/i), { target: { value: 'California' } });
    fireEvent.change(screen.getByLabelText(/District/i), { target: { value: 'San Francisco' } });

    const submitBtn = screen.getByRole('button', { name: /Create Employee/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1);
      expect(handleSubmit).toHaveBeenCalledWith({
        name: 'Robert Brown',
        email: 'robert@test.com',
        mobile: '9123456789',
        country: 'United States',
        state: 'California',
        district: 'San Francisco',
      });
    });
  });
});
