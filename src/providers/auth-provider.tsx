"use client";

import { clearTokens, getAccessToken, setTokens } from "@/lib/auth/token";
import { createContext, useContext, useEffect, useState } from "react";
import { login as loginApi } from "@/lib/api/auth/loginApi";
import { logout as logoutApi } from "@/lib/api/auth/logoutApi";
import { refreshToken } from "@/lib/api/auth/refreshApi";

type AuthContextType = {
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const accessToken = getAccessToken();

                if (accessToken) {
                    setIsAuthenticated(true);
                } else {
                    // Access token is missing, attempt to refresh using the HttpOnly cookie
                    try {
                        const res = await refreshToken();
                        const { accessToken: newAccessToken } = res.data;
                        setTokens(newAccessToken);
                        setIsAuthenticated(true);
                    } catch (refreshErr) {
                        // Refresh failed, meaning refreshToken is also absent/invalid
                        clearTokens();
                        setIsAuthenticated(false);
                    }
                }
            } catch (err) {
                clearTokens();
                setIsAuthenticated(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (username: string, password: string) => {
        const res = await loginApi({ username, password });

        const { accessToken } = res.data;

        setTokens(accessToken);

        setIsAuthenticated(true);
    };

    const logout = async () => {
        try {
            await logoutApi();
        } finally {
            clearTokens();
            setIsAuthenticated(false);
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
}
