import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, vi } from 'vitest';
import Register from '../../src/components/auth/Register.jsx';
import { BrowserRouter } from 'react-router-dom';

describe('Register Component', () => {
    beforeEach(() => {
        global.fetch = vi.fn();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('shows error message when registration fails', async () => {
        // Mock fetch failure
        global.fetch.mockResolvedValueOnce({
            ok: false,
            json: async () => ({ message: 'Registration failed' }),
        });

        const onCloseMock = vi.fn();

        render(
            <BrowserRouter>
                <Register show={true} onClose={onCloseMock} />
            </BrowserRouter>
        );

        // Fill out form
        fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Test User' } });
        fireEvent.change(screen.getByLabelText('Phone Number'), { target: { value: '1234567890' } });
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
        fireEvent.click(screen.getByLabelText('I accept the terms and conditions'));

        // Click register button
        fireEvent.click(screen.getByRole('button', { name: /Register/i }));

        // Check for error message
        await waitFor(() => {
            expect(screen.getByText(/Registration failed/i)).toBeInTheDocument();
        });
    });
});
