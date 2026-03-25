import { DrawerMedicine } from "@/types/drawer"
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";
import { PageDto } from "@/dto/page.dto";
import { AddMedicineDto, DrawerMedicineDto, UpdateMedicineDto } from "@/dto/drawer.dto";
import { toDrawerMedicine, toDrawerMedicineList } from "@/mappers/drawerMapper";

type DrawerMedicinePage = {
    content: DrawerMedicine[];
    last: boolean;
    number: number;
};

export async function fetchDrawerMedicines(page: number, keyword?: string): Promise<DrawerMedicinePage> {
    const res = await apiClient.get<ApiResponse<PageDto<DrawerMedicineDto>>>(
        "/api/drawer/medicines",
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
        content: toDrawerMedicineList(pageData.content),
        last: pageData.last,
        number: pageData.number,
    };
}

export async function addDrawerMedicine(data: AddMedicineDto): Promise<void> {
    await apiClient.post<ApiResponse<null>>("/api/drawer/medicines", data);
}

export async function updateDrawerMedicine(id: number, data: UpdateMedicineDto): Promise<DrawerMedicine> {
    const res = await apiClient.put<ApiResponse<DrawerMedicineDto>>(`/api/drawer/medicines/${id}`, data);
    return toDrawerMedicine(res.data.data);
}

export async function deleteDrawerMedicine(id: number): Promise<void> {
    await apiClient.delete<ApiResponse<null>>(`/api/drawer/medicines/${id}`);
}
