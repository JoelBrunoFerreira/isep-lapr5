import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import AddOperationType from '../../src/components/operationTypes/AddOperationType.jsx';

// Mock `fetch` API
global.fetch = vi.fn(() =>
    Promise.resolve({
        ok: true,
        json: () => Promise.resolve({}),
    })
);

describe('AddOperationType Component', () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    it('updates form fields on user input', () => {
        render(<AddOperationType />);

        const nameInput = screen.getByLabelText(/Name/i);
        const durationInput = screen.getByLabelText(/Anesthesia Preparation Duration/i);

        fireEvent.change(nameInput, { target: { value: 'Operation A' } });
        fireEvent.change(durationInput, { target: { value: '30' } });

        expect(nameInput.value).toBe('Operation A');
        expect(durationInput.value).toBe('30');
    });

    it('removes a staff member on "Remove Staff" button click', () => {
        render(<AddOperationType />);

        const addStaffButton = screen.getByText(/Add Staff/i);
        fireEvent.click(addStaffButton);

        const removeButtons = screen.getAllByText(/Remove Staff/i);
        fireEvent.click(removeButtons[0]);

        const staffRoles = screen.getAllByLabelText(/Role/i);
        expect(staffRoles.length).toBe(1); // Initial staff remains
    });

});
