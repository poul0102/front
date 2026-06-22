import { fetchPharmacyAutoComplete } from "@/lib/api/pharmacy/pharmacyAutoCompleteApi"
import { toPharmacyAutoCompleteList } from "@/mappers/pharmacyMapper"
import { useQuery } from "@tanstack/react-query"

export const usePharmacyAutoComplete = (keyword: string) => {
    return useQuery({
        queryKey: ["pharmacy-autocomplete", keyword],
        queryFn: () => fetchPharmacyAutoComplete(keyword),
        select: toPharmacyAutoCompleteList,
        enabled: keyword.trim().length >= 2,
    });
};
