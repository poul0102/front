import { LoginRequest, LoginResponse } from "@/dto/auth.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const login = async (
    data: LoginRequest
): Promise<ApiResponse<LoginResponse>> => {
    const res = await apiClient.post<ApiResponse<LoginResponse>>(
        "/api/auth/login",
        data
    );

    return res.data;
};
