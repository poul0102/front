import { UpdateMedicineDto } from "@/dto/drawer.dto";
import { updateDrawerMedicine } from "@/lib/api/drawer/drawerApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateDrawerMedicine() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: UpdateMedicineDto }) =>
            updateDrawerMedicine(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["drawer-medicines"] });
        },
    });
}
