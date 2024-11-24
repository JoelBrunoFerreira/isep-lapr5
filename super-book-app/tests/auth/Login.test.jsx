import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, vi } from 'vitest';
import Login from '../../src/components/auth/Login.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AuthContext } from '../../src/components/auth/AuthProvider.jsx';

describe('Login Component', () => {
    it('renders the Login modal and handles login logic', async () => {
        const loginMock = vi.fn().mockResolvedValue('Admin'); // Mock login returning an Admin role
        const onCloseMock = vi.fn(); // Mock close function

        render(
            <AuthContext.Provider value={{ login: loginMock }}>
                <BrowserRouter>
                    <Login show={true} onClose={onCloseMock} />
                </BrowserRouter>
            </AuthContext.Provider>
        );

        // Ensure modal header with "Login" text is rendered
        const modalHeader = screen.getByText('Login', { selector: 'h4' });
        expect(modalHeader).toBeInTheDocument();

        // Ensure login button with "Login" text is rendered
        const loginButton = screen.getByRole('button', { name: 'Login' });
        expect(loginButton).toBeInTheDocument();

        // Simulate user entering email and password
        const emailInput = screen.getByLabelText('Email');
        const passwordInput = screen.getByLabelText('Password');

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });

        // Ensure inputs have the correct values
        expect(emailInput.value).toBe('test@example.com');
        expect(passwordInput.value).toBe('password123');

        // Simulate login button click
        fireEvent.click(loginButton);

        // Ensure the login function is called with correct parameters
        expect(loginMock).toHaveBeenCalledWith('test@example.com', 'password123');

        // Wait for potential role-based redirection (mock behavior)
        expect(await loginMock).toHaveBeenCalledTimes(1);
    });

    it('displays an error message when login fails', async () => {
        const loginMock = vi.fn().mockResolvedValue(false); // Mock login failure
        const onCloseMock = vi.fn();

        render(
            <AuthContext.Provider value={{ login: loginMock }}>
                <BrowserRouter>
                    <Login show={true} onClose={onCloseMock} />
                </BrowserRouter>
            </AuthContext.Provider>
        );

        // Simulate user entering incorrect credentials
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'wrong@example.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrongpassword' } });

        // Simulate login button click
        fireEvent.click(screen.getByRole('button', { name: 'Login' }));

        // Wait for the mock login function to resolve
        expect(await loginMock).toHaveBeenCalledTimes(1);

        // Check if the error message is displayed
        const errorMessage = await screen.findByText("Username doesn’t exist or password is incorrect.");
        expect(errorMessage).toBeInTheDocument();
    });
});
