import { API_TIMEOUT_MS } from "@/constants/api";
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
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

let isRefreshing = false;
let failedQueue: {
    resolve: (value?: unknown) => void;
    reject: (error: any) => void;
    originalRequest: AxiosRequestConfig;
}[] = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach(({ resolve, reject, originalRequest }) => {
        if (error) {
            reject(error);
        } else if (token) {
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(apiClient(originalRequest));
        }
    });

    failedQueue = [];
};

apiClient.interceptors.request.use((config) => {
    const token = getAccessToken();
    if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
        if (typeof window === 'undefined') {
            return Promise.reject(error);
        }

        const originalRequest = error.config;

        const isRefreshCall = originalRequest.url?.includes("/api/auth/refresh");
        const isLoginCall = originalRequest.url?.includes("/api/auth/login");

        if (error.response?.status === 401 && !originalRequest._retry && !isRefreshCall && !isLoginCall) {
            originalRequest._retry = true;

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject, originalRequest });
                });
            }

            isRefreshing = true;

            try {
                const refreshTokenValue = getRefreshToken();

                if (!refreshTokenValue) {
                    throw new Error("refresh token 없음");
                }

                const res = await refreshToken({ refreshToken: refreshTokenValue });
                const { accessToken, refreshToken: newRefreshToken } = res.data;

                setTokens(accessToken, newRefreshToken);

                processQueue(null, accessToken);

                return apiClient(originalRequest);
            } catch (err) {
                processQueue(err, null);
                clearTokens();
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return Promise.reject(err);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);
