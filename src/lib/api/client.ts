import { API_TIMEOUT_MS } from "@/constants/api";
import axios from "axios";
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "../auth/token";
import { refreshToken } from "./auth/refreshApi";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
    throw new Error("NEXT_PUBLIC_API_URL 환경 변수가 설정되지 않았습니다.");
}

export const apiClient = axios.create({
    baseURL,
    withCredentials: true,
    timeout: API_TIMEOUT_MS
});

apiClient.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshTokenValue = getRefreshToken();

                if (!refreshTokenValue) {
                    throw new Error("refresh token 없음");
                }

                const res = await refreshToken({
                    refreshToken: refreshTokenValue,
                });

                const { accessToken, refreshToken: newRefreshToken } = res.data;

                setTokens(accessToken, newRefreshToken);

                originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                return apiClient(originalRequest);
            } catch (err) {
                clearTokens();
                return Promise.reject(new Error("Session expired"));
            }
        }

        return Promise.reject(error);
    }
);
