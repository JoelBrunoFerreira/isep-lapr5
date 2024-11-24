import { createContext, useState, useContext } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

function AuthProvider({ children }) {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [token, setToken] = useState(null);
    const [role, setRole] = useState(null);
    const [userName, setUserName] = useState(null);

    const login = async (email, password) => {
        try {
            const response = await fetch(`${apiBaseUrl}/account/login-BackOfficeUser`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Login was successful", data);

                setIsAuthenticated(true);
                setToken(data.token);
                setRole(data.role);
                setUserName(data.email);

                return data.role;
            } else {
                const errorData = await response.json();
                console.error("Login error", errorData);
                return false;
            }
        } catch (error) {
            console.error("Network error or other exception ", error);
            return false;
        }
    };

    const logout = () => {
        setIsAuthenticated(false);
        setToken(null);
        setRole(null);
        setUserName(null)
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, token, role, userName }}>
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    return useContext(AuthContext);
}
