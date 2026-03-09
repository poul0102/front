import { ApiResponse } from "@/dto/common.dto";
import { MedicineDto } from "@/dto/medicine.dto";
import { PageDto } from "@/dto/page.dto";
import { toMedicineList } from "@/mappers/medicineMapper";
import { Medicine } from "@/types/medicine";
import { apiClient } from "../client";

type MedicinePage = {
    content: Medicine[];
    last: boolean;
    number: number;
};

export async function fetchMedicines(page: number, keyword?: string): Promise<MedicinePage> {
    const res = await apiClient.get<ApiResponse<PageDto<MedicineDto>>>(
        "/api/medicines",
        {
            params: {
                page,
                size: 20,
                keyword,
            },
        }
    );

    const pageData = res.data.data;

    return {
        content: toMedicineList(pageData.content),
        last: pageData.last,
        number: pageData.number,
    };
}
