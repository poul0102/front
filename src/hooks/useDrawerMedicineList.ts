import { fetchDrawerMedicines } from "@/lib/api/drawer/drawerApi";
import { useInfiniteQuery } from "@tanstack/react-query";

export function useDrawerMedicineList(keyword?: string) {
    return useInfiniteQuery({
        queryKey: ["drawer-medicines", keyword],

        queryFn: async ({ pageParam = 0 }) => fetchDrawerMedicines(pageParam, keyword),

        initialPageParam: 0,

        getNextPageParam: (lastPage) => {
            if (lastPage.last) return undefined;
            return lastPage.number + 1;
        },
    });
}
