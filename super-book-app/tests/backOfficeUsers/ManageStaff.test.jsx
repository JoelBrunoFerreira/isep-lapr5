import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { vi } from 'vitest';
import axios from 'axios';
import ManageStaff from '../../src/components/backOfficeUsers/ManageStaff.jsx';

vi.mock('axios');

describe('ManageStaff Component', () => {
    const mockApiBaseUrl = 'http://localhost:5212/api/v1';

    beforeAll(() => {
        import.meta.env.VITE_API_BASE_URL = mockApiBaseUrl;
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    test('fetches and displays staff profiles', async () => {
        axios.get.mockResolvedValueOnce({
            data: [
                {
                    staffId: '1',
                    licenseNumberId: '1234',
                    fullName: 'John Doe',
                    specializations: [{ specializationTypes: 'Cardiology' }],
                    email: 'john.doe@example.com',
                    phoneNumber: '123456789',
                },
            ],
        });

        await act(async () => {
            render(<ManageStaff />);
        });

        // Verifica se a tabela foi renderizada
        expect(screen.getByRole('table')).toBeInTheDocument();

        // Verifica se os dados do staff estão presentes
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('123456789')).toBeInTheDocument();
        expect(screen.getByText('Cardiology')).toBeInTheDocument();
    });

    test('handles deleting a staff member', async () => {
        axios.get.mockResolvedValueOnce({
            data: [
                {
                    staffId: '1',
                    licenseNumberId: '1234',
                    fullName: 'John Doe',
                    specializations: [],
                    email: 'john.doe@example.com',
                    phoneNumber: '123456789',
                },
            ],
        });

        axios.delete.mockResolvedValueOnce({});

        await act(async () => {
            render(<ManageStaff />);
        });

        // Clica no ícone de exclusão
        fireEvent.click(screen.getByLabelText(/Delete Profile/i));

        // Verifica se o axios.delete foi chamado corretamente
        await waitFor(() => {
            expect(axios.delete).toHaveBeenCalledWith(`${mockApiBaseUrl}/staff/john.doe@example.com`);
        });
    });
});
