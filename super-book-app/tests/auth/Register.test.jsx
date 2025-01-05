import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, vi, beforeEach, afterEach } from 'vitest';
import Register from '../../src/components/auth/Register.jsx';
import { BrowserRouter } from 'react-router-dom';

describe('Register Component', () => {
    beforeEach(() => {
        global.fetch = vi.fn();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    const fillForm = () => {
        fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Test User' } });
        fireEvent.change(screen.getByLabelText('Phone Number'), { target: { value: '1234567890' } });
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });

        fireEvent.click(screen.getByLabelText('Registo na Plataforma'));
        fireEvent.click(screen.getByLabelText('Prestação de Cuidados de Saúde'));
        fireEvent.click(screen.getByLabelText('Gestão de Sistemas e Serviços Hospitalares'));
        fireEvent.click(screen.getByLabelText('Contacto'));
    };

    it('enables the Register button only when all terms are accepted', async () => {
        render(
            <BrowserRouter>
                <Register show={true} onClose={() => {}} />
            </BrowserRouter>
        );

        // Initially, the button should be disabled
        const registerButton = screen.getByRole('button', { name: /Register/i });
        expect(registerButton).toBeDisabled();

        // Accept all terms
        fireEvent.click(screen.getByLabelText('Registo na Plataforma'));
        fireEvent.click(screen.getByLabelText('Prestação de Cuidados de Saúde'));
        fireEvent.click(screen.getByLabelText('Gestão de Sistemas e Serviços Hospitalares'));
        fireEvent.click(screen.getByLabelText('Contacto'));

        // Button should be enabled now
        expect(registerButton).not.toBeDisabled();
    });

    it('closes the modal when the close button is clicked', async () => {
        const onCloseMock = vi.fn();

        render(
            <BrowserRouter>
                <Register show={true} onClose={onCloseMock} />
            </BrowserRouter>
        );

        fireEvent.click(screen.getByRole('button', { name: /Close/i }));

        await waitFor(() => {
            expect(onCloseMock).toHaveBeenCalled();
        });
    });
});
