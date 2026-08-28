import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { EmployeeSearch } from '../components/dumb/EmployeeSearch';

describe('EmployeeSearch Component', () => {
  it('renders search input and triggers submission', () => {
    const handleSearchSubmit = vi.fn();
    render(
      <EmployeeSearch
        searchQuery=""
        onSearchChange={vi.fn()}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={vi.fn()}
        searchStatus="idle"
        searchError={null}
      />
    );

    const input = screen.getByLabelText(/search employee by ID/i);
    fireEvent.change(input, { target: { value: '99' } });

    const searchBtn = screen.getByRole('button', { name: /Search ID/i });
    fireEvent.click(searchBtn);

    expect(handleSearchSubmit).toHaveBeenCalledWith('99');
  });

  it('displays warning alert when employee ID is not found', () => {
    render(
      <EmployeeSearch
        searchQuery="999"
        onSearchChange={vi.fn()}
        onSearchSubmit={vi.fn()}
        onClearSearch={vi.fn()}
        searchStatus="not_found"
        searchError='No employee found with ID "999". Please check the ID and try again.'
      />
    );

    expect(
      screen.getByText(/No employee found with ID "999". Please check the ID and try again./i)
    ).toBeInTheDocument();
  });
});
