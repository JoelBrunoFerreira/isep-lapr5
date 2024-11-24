import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { vi } from 'vitest';
import axios from 'axios';
import ManagePatients from '../../src/components/backOfficeUsers/ManagePatients.jsx';

// Mock Axios
vi.mock('axios');

describe('ManagePatients Component', () => {
    const mockApiBaseUrl = 'http://localhost:5212/api/v1';

    beforeAll(() => {
        import.meta.env.VITE_API_BASE_URL = mockApiBaseUrl;
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    test('fetches and displays patient profiles', async () => {
        axios.get.mockResolvedValueOnce({
            data: [
                {
                    medicalRecordNumber: 'MR123',
                    firstName: 'John',
                    lastName: 'Doe',
                    dateOfBirth: '1990-01-01',
                    gender: 'Male',
                    phoneNumber: '123456789',
                    email: 'john.doe@example.com',
                    emergencyContact: '987654321',
                    medicalRecord: 'Record123',
                },
            ],
        });

        await act(async () => {
            render(<ManagePatients />);
        });

        // Verifica se a tabela foi renderizada com os dados
        const table = screen.getByRole('table');
        expect(table).toBeInTheDocument();

        // Verifica se os dados do paciente estão presentes
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('123456789')).toBeInTheDocument();
        expect(screen.getByText('Record123')).toBeInTheDocument();
    });

    test('handles adding a new patient', async () => {
        axios.post.mockResolvedValueOnce({});
        axios.get.mockResolvedValueOnce({ data: [] });

        await act(async () => {
            render(<ManagePatients />);
        });

        // Preenche o formulário
        fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Jane Smith' } });
        fireEvent.change(screen.getByLabelText(/Date of Birth/i), { target: { value: '1995-05-15' } });
        fireEvent.change(screen.getByLabelText(/Gender/i), { target: { value: 'Female' } });
        fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '987654321' } });
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'jane.smith@example.com' } });
        fireEvent.change(screen.getByLabelText(/Emergency Contact/i), { target: { value: '123456789' } });
        fireEvent.change(screen.getByLabelText(/Medical Record/i), { target: { value: 'MR456' } });

        // Submete o formulário
        fireEvent.click(screen.getByText(/Add Patient/i));

        // Verifica se o Axios post foi chamado com os dados corretos
        await waitFor(() => {
            expect(axios.post).toHaveBeenCalledWith(`${mockApiBaseUrl}/patient`, {
                fullName: 'Jane Smith',
                dateOfBirth: '1995-05-15',
                gender: 'Female',
                phoneNumber: '987654321',
                email: 'jane.smith@example.com',
                emergencyContact: '123456789',
                medicalRecord: 'MR456',
            });
        });
    });

    test('handles deleting a patient', async () => {
        axios.get.mockResolvedValueOnce({
            data: [
                {
                    medicalRecordNumber: 'MR123',
                    firstName: 'John',
                    lastName: 'Doe',
                    dateOfBirth: '1990-01-01',
                    gender: 'Male',
                    phoneNumber: '123456789',
                    email: 'john.doe@example.com',
                    emergencyContact: '987654321',
                    medicalRecord: 'Record123',
                },
            ],
        });

        axios.delete.mockResolvedValueOnce({});

        await act(async () => {
            render(<ManagePatients />);
        });

        // Localiza o ícone de exclusão na tabela
        const deleteIcon = screen.getByLabelText('Delete Patient');
        fireEvent.click(deleteIcon);

        // Localiza o botão de confirmação na modal
        const confirmDeleteButton = screen.getByLabelText('Confirm Delete');
        fireEvent.click(confirmDeleteButton);

        // Verifica se a chamada ao Axios foi feita corretamente
        await waitFor(() => {
            expect(axios.delete).toHaveBeenCalledWith(`${mockApiBaseUrl}/patient/MR123`);
        });
    });

});
