import { SignUpRequest } from "@/dto/auth.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const signUp = async (
    data: SignUpRequest
): Promise<ApiResponse<null>> => {
    const res = await apiClient.post<ApiResponse<null>>(
        "/api/users/signup",
        data
    );

    return res.data;
};
