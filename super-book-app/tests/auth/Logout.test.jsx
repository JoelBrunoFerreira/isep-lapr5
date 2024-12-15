import { describe, it, vi } from 'vitest';
import { render, fireEvent, screen } from '@testing-library/react'; // Import 'screen'
import Logout from '../../src/components/auth/Logout.jsx';
import { BrowserRouter } from 'react-router-dom';
import AuthProvider from '../../src/components/auth/AuthProvider.jsx';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return { ...actual, useNavigate: () => mockNavigate };
});

describe('Logout', () => {
    it('renders correctly and logs out', async () => {
        const mockLogout = vi.fn();

        render(
            <AuthProvider>
                <Logout />
            </AuthProvider>,
            { wrapper: BrowserRouter }
        );

        // Ensure 'screen' is used properly
        fireEvent.click(screen.getByText(/Logout/i)); // Finds the Logout button
        expect(mockNavigate).toHaveBeenCalledWith('/'); // Verify navigation
    });
});
