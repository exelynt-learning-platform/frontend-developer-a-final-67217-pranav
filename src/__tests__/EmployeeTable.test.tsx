import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { EmployeeTable } from '../components/dumb/EmployeeTable';
import type { Employee } from '../types/employee';

const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    email: 'sarah@test.com',
    mobile: '9876543210',
    country: 'United States',
    state: 'California',
    district: 'Los Angeles',
  },
  {
    id: '2',
    name: 'Aarav Patel',
    email: 'aarav@test.com',
    mobile: '9123456789',
    country: 'India',
    state: 'Maharashtra',
    district: 'Mumbai',
  },
];

describe('EmployeeTable Component', () => {
  it('renders employee records in table rows with Name, Email, Mobile, and Country', () => {
    render(
      <EmployeeTable
        employees={mockEmployees}
        onView={vi.fn()}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText('Sarah Connor')).toBeInTheDocument();
    expect(screen.getByText('sarah@test.com')).toBeInTheDocument();
    expect(screen.getByText('9876543210')).toBeInTheDocument();
    expect(screen.getByText('United States')).toBeInTheDocument();

    expect(screen.getByText('Aarav Patel')).toBeInTheDocument();
    expect(screen.getByText('aarav@test.com')).toBeInTheDocument();
    expect(screen.getByText('9123456789')).toBeInTheDocument();
    expect(screen.getByText('India')).toBeInTheDocument();
  });

  it('triggers onEdit callback when edit icon button is clicked', () => {
    const handleEdit = vi.fn();
    render(
      <EmployeeTable
        employees={mockEmployees}
        onView={vi.fn()}
        onEdit={handleEdit}
        onDelete={vi.fn()}
      />
    );

    const editBtn = screen.getByLabelText(/edit employee Sarah Connor/i);
    fireEvent.click(editBtn);

    expect(handleEdit).toHaveBeenCalledTimes(1);
    expect(handleEdit).toHaveBeenCalledWith(mockEmployees[0]);
  });

  it('triggers onDelete callback when delete icon button is clicked', () => {
    const handleDelete = vi.fn();
    render(
      <EmployeeTable
        employees={mockEmployees}
        onView={vi.fn()}
        onEdit={vi.fn()}
        onDelete={handleDelete}
      />
    );

    const deleteBtn = screen.getByLabelText(/delete employee Aarav Patel/i);
    fireEvent.click(deleteBtn);

    expect(handleDelete).toHaveBeenCalledTimes(1);
    expect(handleDelete).toHaveBeenCalledWith(mockEmployees[1]);
  });
});
