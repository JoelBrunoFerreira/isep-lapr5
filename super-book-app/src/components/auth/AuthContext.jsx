import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [token, setToken] = useState(null);

    const login = async (email, password) => {
        try {
            const response = await fetch('http://localhost:5212/api/v1/account/login-BackOfficeUser', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                console.log("Login was successful", data);

                setIsAuthenticated(true);
                setToken(token);
                return true;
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
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, token }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}