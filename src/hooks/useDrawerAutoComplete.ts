import { fetchDrawerAutoComplete } from "@/lib/api/drawer/drawerAutoCompleteApi"
import { useQuery } from "@tanstack/react-query"

export const useDrawerAutoComplete = (keyword: string) => {
    return useQuery({
        queryKey: ["drawer-autocomplete", keyword],
        queryFn: () => fetchDrawerAutoComplete(keyword),
        enabled: keyword.trim().length >= 2,
    });
};
