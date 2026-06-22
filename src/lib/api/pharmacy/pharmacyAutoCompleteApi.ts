import { PharmacyAutoCompleteDto } from "@/dto/pharmacy.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";

export const fetchPharmacyAutoComplete = async (keyword: string): Promise<PharmacyAutoCompleteDto[]> => {
    const res = await apiClient.get<ApiResponse<PharmacyAutoCompleteDto[]>>(
        "/api/pharmacies/autocomplete",
        {
            params: {
                keyword,
            },
        }
    );

    return res.data.data;
}
