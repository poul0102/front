"use client";

import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "@/lib/auth/token";
import { createContext, useContext, useEffect, useState } from "react";
import { login as loginApi } from "@/lib/api/auth/loginApi";
import { logout as logoutApi } from "@/lib/api/auth/logoutApi";

type AuthContextType = {
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = getAccessToken();
        const refreshToken = getRefreshToken();

        if (token) {
            setIsAuthenticated(true);
        } else if (refreshToken) { }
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
        } catch (error) {
            console.error("로그아웃 API 실패", error);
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
