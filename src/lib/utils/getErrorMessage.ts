import { ApiResponse } from "@/dto/common.dto";
import axios from "axios";

export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError<ApiResponse<any>>(error)) {
        const res = error.response?.data;

        if (!res) return "요청 처리 중 오류가 발생했습니다.";

        if (res.data && typeof res.data === "object" && !Array.isArray(res.data)) {
            const firstError = Object.values(res.data)[0];

            if (typeof firstError === "string") {
                return firstError;
            }
        }

        return res.message ?? "요청 처리 중 오류가 발생했습니다.";
    }

    return "알 수 없는 오류가 발생했습니다.";
}