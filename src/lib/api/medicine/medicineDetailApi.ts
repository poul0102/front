import { ApiResponse } from "@/dto/common.dto";
import { MedicineDetailDto } from "@/dto/medicine.dto";
import { apiClient } from "../client";


export const fetchMedicineDetail = async (id: number): Promise<MedicineDetailDto> => {
    const res = await apiClient.get<ApiResponse<MedicineDetailDto>>(
        `/api/medicines/${id}`
    );

    return res.data.data;
}
