"use client";

import { clearTokens, getAccessToken, setTokens } from "@/lib/auth/token";
import { createContext, useContext, useEffect, useState } from "react";
import { login as loginApi } from "@/lib/api/auth/loginApi";
import { logout as logoutApi } from "@/lib/api/auth/logoutApi";
import { refreshToken } from "@/lib/api/auth/refreshApi";
import { useQueryClient } from "@tanstack/react-query";

type AuthContextType = {
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const queryClient = useQueryClient();

    const [authState, setAuthState] = useState({
        isAuthenticated: false,
        isLoading: true,
    });

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const accessToken = getAccessToken();

                if (accessToken) {
                    setAuthState({ isAuthenticated: true, isLoading: false });
                } else {
                    try {
                        const res = await refreshToken();
                        const { accessToken: newAccessToken } = res.data;
                        setTokens(newAccessToken);
                        setAuthState({ isAuthenticated: true, isLoading: false });
                    } catch (refreshErr) {
                        clearTokens();
                        setAuthState({ isAuthenticated: false, isLoading: false });
                    }
                }
            } catch (err) {
                clearTokens();
                setAuthState({ isAuthenticated: false, isLoading: false });
            }
        };

        initializeAuth();
    }, []);

    const login = async (username: string, password: string) => {
        const res = await loginApi({ username, password });
        const { accessToken } = res.data;

        queryClient.clear();

        setTokens(accessToken);

        setAuthState({ isAuthenticated: true, isLoading: false });
    };

    const logout = async () => {
        try {
            await logoutApi();
        } finally {
            queryClient.clear();
            clearTokens();
            setAuthState({ isAuthenticated: false, isLoading: false });
        }
    };

    return (
        <AuthContext.Provider value={{ ...authState, login, logout }}>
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
