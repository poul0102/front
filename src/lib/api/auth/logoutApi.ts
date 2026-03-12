import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const logout = async (): Promise<ApiResponse<null>> => {
    const res = await apiClient.post<ApiResponse<null>>(
        "/api/auth/logout"
    );

    return res.data;
};
