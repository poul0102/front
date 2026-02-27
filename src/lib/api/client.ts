import { API_TIMEOUT_MS } from "@/constants/api";
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
    if (process.env.NODE_ENV === "production") {
        throw new Error("NEXT_PUBLIC_API_URL 환경 변수가 설정되지 않았습니다.");
    } else {
        console.warn(
            "NEXT_PUBLIC_API_URL 환경 변수가 설정되지 않았습니다."
        )
    }
}

export const apiClient = axios.create({
    baseURL,
    withCredentials: true,
    timeout: API_TIMEOUT_MS
})
