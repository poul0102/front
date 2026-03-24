import { fetchMedicineDetail, fetchMedicineDetailByItemSeq } from "@/lib/api/medicine/medicineDetailApi"
import { toMedicineDetail } from "@/mappers/medicineMapper";
import { MedicineDetail } from "@/types/medicine";
import { useQuery } from "@tanstack/react-query"

export const useMedicineDetail = (id?: number) => {
    return useQuery<MedicineDetail>({
        queryKey: ["medicine-detail", id],
        queryFn: async () => {
            const dto = await fetchMedicineDetail(id!);
            return toMedicineDetail(dto);
        },
        enabled: !!id,
        staleTime: 1000 * 60 * 5,
    });
};

export const useMedicineDetailByItemSeq = (itemSeq?: string) => {
    return useQuery<MedicineDetail>({
        queryKey: ["medicine-detail", itemSeq],
        queryFn: async () => {
            const dto = await fetchMedicineDetailByItemSeq(itemSeq!);
            return toMedicineDetail(dto);
        },
        enabled: !!itemSeq,
        staleTime: 1000 * 60 * 5,
    });
};
