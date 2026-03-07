import { fetchMedicineDetail } from "@/lib/api/medicineDetailApi"
import { toMedicineDetail } from "@/mappers/medicineMapper";
import { MedicineDetail } from "@/types/medicine";
import { useQuery } from "@tanstack/react-query"

export const useMedicineDetail = (id?: number) => {
    return useQuery<MedicineDetail>({
        queryKey: ["medicine-detail", id],
        queryFn: async ({ queryKey }) => {
            const [, id] = queryKey;
            const dto = await fetchMedicineDetail(id as number);
            return toMedicineDetail(dto);
        },
        enabled: !!id,
        staleTime: 1000 * 60 * 5,
    });
};
