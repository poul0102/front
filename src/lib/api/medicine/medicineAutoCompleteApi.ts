import { ApiResponse } from "@/dto/common.dto";
import { MedicineAutoCompleteDto } from "@/dto/medicine.dto";
import { apiClient } from "../client";


export const fetchMedicineAutoComplete = async (keyword: string): Promise<MedicineAutoCompleteDto[]> => {
    const res = await apiClient.get<ApiResponse<MedicineAutoCompleteDto[]>>(
        "/api/medicines/autocomplete",
        {
            params: {
                keyword,
            },
        }
    );

    return res.data.data;
}
