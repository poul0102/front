import { fetchMedicines } from "@/lib/api/medicine/medicineApi";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useMedicineList(keyword?: string) {
    return useInfiniteQuery({
        queryKey: ["medicines", keyword],

        queryFn: async ({ pageParam = 0 }) => fetchMedicines(pageParam, keyword),

        initialPageParam: 0,

        getNextPageParam: (lastPage) => {
            if (lastPage.last) return undefined;
            return lastPage.number + 1;
        },
    });
}
