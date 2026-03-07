import { fetchMedicineAutoComplete } from "@/lib/api/medicineAutoCompleteApi";
import { toAutoCompleteMedicineList } from "@/mappers/medicineMapper";
import { useQuery } from "@tanstack/react-query"

export const useMedicineAutoComplete = (keyword: string) => {
    return useQuery({
        queryKey: ["medicine-autocomplete", keyword],
        queryFn: () => fetchMedicineAutoComplete(keyword),
        select: toAutoCompleteMedicineList,
        enabled: keyword.length > 1,
    });
};