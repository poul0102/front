import { LogoutRequest } from "@/dto/auth.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const logout = async (
    data: LogoutRequest
): Promise<ApiResponse<null>> => {
    const res = await apiClient.post<ApiResponse<null>>(
        "/api/auth/logout",
        data
    );

    return res.data;
};
