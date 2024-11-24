import { render, screen, act, within } from '@testing-library/react';
import { vi } from 'vitest';
import axios from 'axios';
import ManageAccounts from '../../src/components/backOfficeUsers/ManageAccounts.jsx';

// Mock Axios
vi.mock('axios');

describe('ManageAccounts Component', () => {
    const mockApiBaseUrl = 'http://localhost:5212/api/v1';

    beforeAll(() => {
        import.meta.env.VITE_API_BASE_URL = mockApiBaseUrl;
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    test('fetches and displays user accounts', async () => {
        axios.get.mockResolvedValueOnce({
            data: [
                { email: 'user1@example.com', role: 'Admin', isActive: true },
                { email: 'user2@example.com', role: 'Doctor', isActive: false },
            ],
        });

        await act(async () => {
            render(<ManageAccounts />);
        });

        const table = await screen.findByRole('table');

        // Check rows in the table
        const rows = within(table).getAllByRole('row');
        expect(rows).toHaveLength(3); // Includes header + 2 users

        // Check specific data in the table
        const adminCell = within(table).getByText('Admin');
        expect(adminCell).toBeInTheDocument();

        const doctorCell = within(table).getByText('Doctor');
        expect(doctorCell).toBeInTheDocument();
    });

});
