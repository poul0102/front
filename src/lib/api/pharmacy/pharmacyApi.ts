import { PharmacyLocationDto, PharmacyLocationRequestDto } from "@/dto/pharmacy.dto";
import { PharmacyLocation } from "@/types/pharmacy";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";
import { toPharmacyLocationList } from "@/mappers/pharmacyMapper";

export async function fetchPharmacyLocations(params: PharmacyLocationRequestDto): Promise<PharmacyLocation[]> {
    const res = await apiClient.get<ApiResponse<PharmacyLocationDto[]>>(
        "/api/pharmacies/locations",
        { params }
    );

    return toPharmacyLocationList(res.data.data);
}
