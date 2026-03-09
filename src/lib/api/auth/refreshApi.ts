import { RefreshRequest, RefreshResponse } from "@/dto/auth.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const refreshToken = async (
    data: RefreshRequest
): Promise<ApiResponse<RefreshResponse>> => {
    const res = await apiClient.post<ApiResponse<RefreshResponse>>(
        "/api/auth/refresh",
        data
    );

    return res.data;
};
