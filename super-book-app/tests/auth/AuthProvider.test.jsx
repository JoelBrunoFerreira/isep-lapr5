import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import AuthProvider, { useAuth } from '../../src/components/auth/AuthProvider.jsx';

vi.mock('react', async () => {
    const react = await vi.importActual('react');
    return { ...react, createContext: vi.fn(react.createContext) };
});

const MockComponent = () => {
    const { login, logout, isAuthenticated, userName } = useAuth();
    return (
        <div>
            <p>Is Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
            <p>User: {userName}</p>
            <button onClick={() => login('test@test.com', 'password')}>Login</button>
            <button onClick={logout}>Logout</button>
        </div>
    );
};

describe('AuthProvider', () => {
    it('renders children correctly', () => {
        render(
            <AuthProvider>
                <MockComponent />
            </AuthProvider>
        );

        expect(screen.getByText(/Is Authenticated/i)).toBeDefined();
    });

    it('calls login and updates state', async () => {
        const mockFetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ token: 'fake-token', role: 'Admin', email: 'test@test.com' }),
        });
        global.fetch = mockFetch;

        render(
            <AuthProvider>
                <MockComponent />
            </AuthProvider>
        );

        await act(async () => {
            screen.getByText(/Login/i).click();
        });

        expect(mockFetch).toHaveBeenCalledOnce();
        expect(screen.getByText(/Is Authenticated: Yes/i)).toBeDefined();
        expect(screen.getByText(/User: test@test.com/i)).toBeDefined();
    });

    it('calls logout and updates state', async () => {
        render(
            <AuthProvider>
                <MockComponent />
            </AuthProvider>
        );

        await act(async () => {
            screen.getByText(/Logout/i).click();
        });

        expect(screen.getByText(/Is Authenticated: No/i)).toBeDefined();
        expect(screen.getByText(/User:/i)).toBeDefined();
    });
});
