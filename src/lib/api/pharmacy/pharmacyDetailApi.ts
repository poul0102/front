import { PharmacyDetailDto } from "@/dto/pharmacy.dto";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";
import { PharmacyDetail } from "@/types/pharmacy";
import { toPharmacyDetail } from "@/mappers/pharmacyMapper";

export async function fetchPharmacyDetail(id: number): Promise<PharmacyDetail> {
    const res = await apiClient.get<ApiResponse<PharmacyDetailDto>>(
        `/api/pharmacies/${id}`
    );

    return toPharmacyDetail(res.data.data);
}
