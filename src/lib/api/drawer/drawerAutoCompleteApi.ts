import { DrawerAutoCompleteMedicine } from "@/types/drawer";
import { apiClient } from "../client";
import { ApiResponse } from "@/dto/common.dto";
import { DrawerAutoCompleteDto } from "@/dto/drawer.dto";
import { toDrawerAutoCompleteMedicineList } from "@/mappers/drawerMapper";

export async function fetchDrawerAutoComplete(keyword: string): Promise<DrawerAutoCompleteMedicine[]> {
    const res = await apiClient.get<ApiResponse<DrawerAutoCompleteDto[]>>(
        "/api/drawer/medicines/autocomplete",
        {
            params: {keyword},
        }
    );

    return toDrawerAutoCompleteMedicineList(res.data.data);
}
