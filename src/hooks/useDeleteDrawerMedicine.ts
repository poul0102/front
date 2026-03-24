import { deleteDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteDrawerMedcine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteDrawerMedicine(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["drawer-medicines"] });
        },
    });
}
