import { RefreshResponse } from "@/dto/auth.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const refreshToken = async (): Promise<ApiResponse<RefreshResponse>> => {
    const res = await apiClient.post<ApiResponse<RefreshResponse>>(
        "/api/auth/refresh"
    );

    return res.data;
};
