"use client";

import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "@/lib/auth/token";
import { createContext, useContext, useEffect, useState } from "react";
import { login as loginApi } from "@/lib/api/auth/loginApi";
import { logout as logoutApi } from "@/lib/api/auth/logoutApi";
import { refreshToken } from "@/lib/api/auth/refreshApi";

type AuthContextType = {
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                const accessToken = getAccessToken();
                const refreshTokenValue = getRefreshToken();

                if (accessToken) {
                    setIsAuthenticated(true);
                } else if (refreshTokenValue) {
                    const res = await refreshToken({ refreshToken: refreshTokenValue });
                    const { accessToken: newAccessToken, refreshToken: newRefreshToken } = res.data;
                    setTokens(newAccessToken, newRefreshToken);
                    setIsAuthenticated(true);
                }
            } catch (err) {
                console.error("자동 로그인 실패");
                clearTokens();
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();
    }, []);

    const login = async (username: string, password: string) => {
        const res = await loginApi({ username, password });

        const { accessToken, refreshToken } = res.data;

        setTokens(accessToken, refreshToken);

        setIsAuthenticated(true);
    };

    const logout = async () => {
        try {
            const refreshToken = getRefreshToken();

            if (refreshToken) {
                await logoutApi({ refreshToken });
            }
        } finally {
            clearTokens();
            setIsAuthenticated(false);
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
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
